import type { IncomingMessage, ServerResponse } from 'node:http'
import {
  hashPassword,
  parseCookie,
  SESSION_COOKIE_NAME,
  verifyPassword,
  verifySessionToken,
} from './_auth.js'

async function readBody(req: IncomingMessage & { body?: unknown }): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(Buffer.from(chunk))
  if (!chunks.length) return {}
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>
}

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.statusCode = 405
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }))
    return
  }

  const token = parseCookie(req.headers.cookie, SESSION_COOKIE_NAME)
  const session = verifySessionToken(token)
  if (!session) {
    res.statusCode = 401
    res.end(JSON.stringify({ ok: false, error: 'Unauthorized.' }))
    return
  }

  let body: Record<string, unknown>
  try {
    body = await readBody(req)
  } catch {
    res.statusCode = 400
    res.end(JSON.stringify({ ok: false, error: 'Invalid request body.' }))
    return
  }

  const currentPassword = String(body.currentPassword ?? '')
  const newPassword = String(body.newPassword ?? '')

  const storedHash = process.env.ADMIN_PASSWORD_HASH ?? ''
  if (!verifyPassword(currentPassword, storedHash)) {
    res.statusCode = 403
    res.end(JSON.stringify({ ok: false, error: 'Current password is incorrect.' }))
    return
  }

  if (newPassword.length < 10) {
    res.statusCode = 400
    res.end(JSON.stringify({ ok: false, error: 'New password must be at least 10 characters long.' }))
    return
  }

  const newHash = hashPassword(newPassword)
  res.statusCode = 200
  res.end(
    JSON.stringify({
      ok: true,
      newHash,
      message:
        'Password hash generated securely. Update ADMIN_PASSWORD_HASH and set ADMIN_REQUIRE_PASSWORD_CHANGE=false in your host environment secrets (Vercel / server env) and redeploy.',
    }),
  )
}

