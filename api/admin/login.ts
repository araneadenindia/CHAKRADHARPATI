import type { IncomingMessage, ServerResponse } from 'node:http'
import {
  buildSessionCookie,
  clearAttempts,
  getClientIp,
  isRateLimited,
  isServerAuthConfigured,
  recordFailedAttempt,
  signSession,
  verifyPassword,
} from './_auth.js'

interface JsonRes extends ServerResponse {
  status?: (code: number) => JsonRes
  json?: (data: unknown) => void
}

function sendJson(res: JsonRes, code: number, data: unknown, cookie?: string) {
  if (cookie) res.setHeader('Set-Cookie', cookie)
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.statusCode = code
  res.end(JSON.stringify(data))
}

async function readBody(req: IncomingMessage & { body?: unknown }): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(Buffer.from(chunk))
  if (!chunks.length) return {}
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>
}

export default async function handler(req: IncomingMessage & { body?: unknown }, res: JsonRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' })
  }

  if (!isServerAuthConfigured()) {
    return sendJson(res, 503, {
      ok: false,
      error:
        'Server-side admin authentication is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD_HASH, and ADMIN_SESSION_SECRET (32+ chars) in your server environment.',
    })
  }

  const ip = getClientIp(req.headers)
  if (isRateLimited(ip)) {
    return sendJson(res, 429, {
      ok: false,
      error: 'Too many failed login attempts. Please wait 15 minutes and try again.',
    })
  }

  let body: Record<string, unknown>
  try {
    body = await readBody(req)
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid request body.' })
  }

  const username = String(body.username ?? '').trim()
  const password = String(body.password ?? '')
  const expectedUser = process.env.ADMIN_USERNAME!
  const expectedHash = process.env.ADMIN_PASSWORD_HASH!

  if (username !== expectedUser || !verifyPassword(password, expectedHash)) {
    recordFailedAttempt(ip)
    return sendJson(res, 401, { ok: false, error: 'Invalid username or password.' })
  }

  clearAttempts(ip)
  const mustChangePassword = process.env.ADMIN_REQUIRE_PASSWORD_CHANGE !== 'false'
  const token = signSession({ sub: username, mustChangePassword })
  if (!token) {
    return sendJson(res, 500, { ok: false, error: 'Unable to create session token.' })
  }

  return sendJson(
    res,
    200,
    { ok: true, username, mustChangePassword },
    buildSessionCookie(token),
  )
}

