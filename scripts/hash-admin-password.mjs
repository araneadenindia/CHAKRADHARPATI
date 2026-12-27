#!/usr/bin/env node
/**
 * Generate a salted scrypt ADMIN_PASSWORD_HASH without storing plaintext in git.
 * Usage:
 *   node scripts/hash-admin-password.mjs "YourStrongPassword"
 */
import crypto from 'node:crypto'

const password = process.argv[2]
if (!password || password.length < 10) {
  console.error('Usage: node scripts/hash-admin-password.mjs "<password (min 10 chars)>"')
  process.exit(1)
}

const salt = crypto.randomBytes(16)
const derived = crypto.scryptSync(password, salt, 64)
const hash = `scrypt:${salt.toString('hex')}:${derived.toString('hex')}`
const sessionSecret = crypto.randomBytes(32).toString('hex')

console.log('\nAdd these strictly as SERVER-SIDE environment variables (NEVER VITE_*):')
console.log(`ADMIN_USERNAME=admin`)
console.log(`ADMIN_PASSWORD_HASH=${hash}`)
console.log(`ADMIN_SESSION_SECRET=${sessionSecret}`)
console.log(`ADMIN_REQUIRE_PASSWORD_CHANGE=true\n`)

