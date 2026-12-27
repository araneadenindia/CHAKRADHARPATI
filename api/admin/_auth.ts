import crypto from 'node:crypto'

export interface SessionPayload {
  sub: string
  iat: number
  exp: number
  mustChangePassword: boolean
}

export const SESSION_COOKIE_NAME = 'cp_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 hours
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 min
const RATE_LIMIT_MAX_ATTEMPTS = 8

// Per-instance brute-force rate limiter (use Redis/Upstash KV in multi-region prod)
const attemptStore = new Map<string, { count: number; resetAt: number }>()

export function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = attemptStore.get(ip)
  if (!entry || now > entry.resetAt) return false
  return entry.count >= RATE_LIMIT_MAX_ATTEMPTS
}

export function recordFailedAttempt(ip: string): void {
  const now = Date.now()
  const entry = attemptStore.get(ip)
  if (!entry || now > entry.resetAt) {
    attemptStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return
  }
  entry.count += 1
}

export function clearAttempts(ip: string): void {
  attemptStore.delete(ip)
}

export function getClientIp(headers: Record<string, string | string[] | undefined>): string {
  const fwd = headers['x-forwarded-for']
  if (typeof fwd === 'string') return fwd.split(',')[0].trim()
  if (Array.isArray(fwd) && fwd[0]) return fwd[0].split(',')[0].trim()
  return 'unknown'
}

export function hashPassword(password: string, saltHex?: string): string {
  const salt = saltHex ? Buffer.from(saltHex, 'hex') : crypto.randomBytes(16)
  const derived = crypto.scryptSync(password, salt, 64)
  return `scrypt:${salt.toString('hex')}:${derived.toString('hex')}`
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':')
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false
  const [, saltHex, hashHex] = parts
  try {
    const salt = Buffer.from(saltHex, 'hex')
    const expected = Buffer.from(hashHex, 'hex')
    const derived = crypto.scryptSync(password, salt, expected.length)
    if (derived.length !== expected.length) return false
    return crypto.timingSafeEqual(derived, expected)
  } catch {
    return false
  }
}

function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret || secret.length < 32) return null
  return secret
}

export function signSession(payload: Omit<SessionPayload, 'iat' | 'exp'>): string | null {
  const secret = getSessionSecret()
  if (!secret) return null
  const now = Math.floor(Date.now() / 1000)
  const full: SessionPayload = {
    ...payload,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  }
  const encoded = Buffer.from(JSON.stringify(full)).toString('base64url')
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url')
  return `${encoded}.${sig}`
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  const secret = getSessionSecret()
  if (!secret || !token) return null
  const dot = token.indexOf('.')
  if (dot <= 0) return null
  const encoded = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url')
  const a = Buffer.from(sig)
  const b = Buffer.from(expectedSig)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload
    if (!payload.exp || Math.floor(Date.now() / 1000) >= payload.exp) return null
    return payload
  } catch {
    return null
  }
}

export function parseCookie(cookieHeader: string | undefined, name: string): string | undefined {
  if (!cookieHeader) return undefined
  for (const part of cookieHeader.split(';')) {
    const [k, ...v] = part.trim().split('=')
    if (k === name) return decodeURIComponent(v.join('='))
  }
  return undefined
}

export function buildSessionCookie(token: string): string {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL)
  const flags = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ]
  if (isProd) flags.push('Secure')
  return flags.join('; ')
}

export function buildClearCookie(): string {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL)
  const flags = [`${SESSION_COOKIE_NAME}=`, 'HttpOnly', 'SameSite=Strict', 'Path=/', 'Max-Age=0']
  if (isProd) flags.push('Secure')
  return flags.join('; ')
}

export function isServerAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_USERNAME &&
      process.env.ADMIN_PASSWORD_HASH &&
      process.env.ADMIN_SESSION_SECRET &&
      process.env.ADMIN_SESSION_SECRET.length >= 32,
  )
}

