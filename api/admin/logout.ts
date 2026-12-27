import type { IncomingMessage, ServerResponse } from 'node:http'
import { buildClearCookie } from './_auth.js'

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.statusCode = 405
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }))
    return
  }

  res.setHeader('Set-Cookie', buildClearCookie())
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.statusCode = 200
  res.end(JSON.stringify({ ok: true }))
}

