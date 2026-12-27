import type { IncomingMessage, ServerResponse } from 'node:http'
import {
  isServerAuthConfigured,
  parseCookie,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from './_auth.js'

export default function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')

  if (!isServerAuthConfigured()) {
    res.statusCode = 503
    res.end(
      JSON.stringify({
        authenticated: false,
        configured: false,
        error: 'Server authentication environment variables are not configured.',
      }),
    )
    return
  }

  const token = parseCookie(req.headers.cookie, SESSION_COOKIE_NAME)
  const payload = verifySessionToken(token)
  if (!payload) {
    res.statusCode = 401
    res.end(JSON.stringify({ authenticated: false, configured: true }))
    return
  }

  res.statusCode = 200
  res.end(
    JSON.stringify({
      authenticated: true,
      configured: true,
      username: payload.sub,
      mustChangePassword: payload.mustChangePassword,
    }),
  )
}

