import React, { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULT_CONTENT } from '../data/defaultContent'
import type { PortfolioContent } from '../types/content'

const STORAGE_KEY = 'chakradhar_pati_portfolio_cms_v1'

interface ContentContextValue {
  content: PortfolioContent
  isLocalModified: boolean
  cmsApiConfigured: boolean
  updateContent: (updater: (prev: PortfolioContent) => PortfolioContent) => void
  resetContent: () => void
  exportJson: () => void
  importJson: (jsonText: string) => { ok: boolean; error?: string }
}

const ContentContext = createContext<ContentContextValue | null>(null)

function loadInitialContent(): { data: PortfolioContent; modified: boolean } {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { data: DEFAULT_CONTENT, modified: false }
    const parsed = JSON.parse(saved) as Partial<PortfolioContent>
    if (!parsed || typeof parsed !== 'object') {
      return { data: DEFAULT_CONTENT, modified: false }
    }
    const rawVentures = Array.isArray(parsed.ventures) ? parsed.ventures : DEFAULT_CONTENT.ventures
    return {
      data: {
        ...DEFAULT_CONTENT,
        ...parsed,
        ventures: rawVentures.filter(
          (v) => v.slug !== 'checkmate-ops' && !v.name.toLowerCase().includes('checkmate'),
        ),
        hero: { ...DEFAULT_CONTENT.hero, ...(parsed.hero ?? {}) },
        about: { ...DEFAULT_CONTENT.about, ...(parsed.about ?? {}) },
        nineSfs: {
          ...DEFAULT_CONTENT.nineSfs,
          ...(parsed.nineSfs ?? {}),
          reels: Array.isArray(parsed.nineSfs?.reels) ? parsed.nineSfs.reels : [],
        },
        chakriTalks: {
          ...DEFAULT_CONTENT.chakriTalks,
          ...(parsed.chakriTalks ?? {}),
          reels: Array.isArray(parsed.chakriTalks?.reels) ? parsed.chakriTalks.reels : [],
        },
        school: { ...DEFAULT_CONTENT.school, ...(parsed.school ?? {}) },
        contact: { ...DEFAULT_CONTENT.contact, ...(parsed.contact ?? {}) },
      },
      modified: true,
    }
  } catch {
    return { data: DEFAULT_CONTENT, modified: false }
  }
}

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initial] = useState(loadInitialContent)
  const [content, setContent] = useState<PortfolioContent>(initial.data)
  const [isLocalModified, setIsLocalModified] = useState<boolean>(initial.modified)

  const cmsApiConfigured = Boolean(import.meta.env.VITE_CMS_API_URL)

  useEffect(() => {
    if (!isLocalModified) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
    } catch {
      // Ignore storage quota errors silently
    }
  }, [content, isLocalModified])

  const updateContent = (updater: (prev: PortfolioContent) => PortfolioContent) => {
    setIsLocalModified(true)
    setContent((prev) => updater(prev))
  }

  const resetContent = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    setIsLocalModified(false)
    setContent(DEFAULT_CONTENT)
  }

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'chakradhar-pati-portfolio-content.json'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const importJson = (jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as PortfolioContent
      if (!parsed || !parsed.hero || !parsed.awards || !parsed.nineSfs) {
        return { ok: false, error: 'Invalid schema: missing hero, awards, or nineSfs sections.' }
      }
      setIsLocalModified(true)
      setContent({
        ...parsed,
        ventures: (parsed.ventures ?? []).filter(
          (v) => v.slug !== 'checkmate-ops' && !v.name.toLowerCase().includes('checkmate'),
        ),
      })
      return { ok: true }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to parse JSON content.',
      }
    }
  }

  return (
    <ContentContext.Provider
      value={{
        content,
        isLocalModified,
        cmsApiConfigured,
        updateContent,
        resetContent,
        exportJson,
        importJson,
      }}
    >
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used inside ContentProvider')
  return ctx
}
