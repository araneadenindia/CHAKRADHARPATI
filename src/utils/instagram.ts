/**
 * Official Instagram URL parser & validation helpers.
 * Never scrapes Instagram or generates unofficial URLs.
 */

export interface ParsedInstagramUrl {
  shortcode: string
  canonicalUrl: string
  embedUrl: string
  type: 'reel' | 'p'
}

const IG_PATH_REGEX = /^\/(reels?|p)\/([A-Za-z0-9_-]{5,24})\/?$/

export function parseInstagramReelUrl(rawUrl: string): ParsedInstagramUrl | null {
  const trimmed = rawUrl.trim()
  if (!trimmed) return null

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return null
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '')
  if (host !== 'instagram.com') return null
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null

  const match = parsed.pathname.match(IG_PATH_REGEX)
  if (!match) return null

  const rawType = match[1]
  const shortcode = match[2]
  const type: 'reel' | 'p' = rawType === 'p' ? 'p' : 'reel'

  return {
    shortcode,
    type,
    canonicalUrl: `https://www.instagram.com/${type}/${shortcode}/`,
    embedUrl: `https://www.instagram.com/${type}/${shortcode}/embed/`,
  }
}

export function isValidImageSrc(raw: string): boolean {
  const t = raw.trim()
  if (!t) return false
  if (t.startsWith('/') || t.startsWith('data:image/')) return true
  try {
    const u = new URL(t)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

