import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react'
import type { InstagramReelItem } from '../types/content'
import { usePrefersReducedMotion } from '../hooks/useMotion'
import { LogoFrame } from './LogoFrame'
import { isValidImageSrc, parseInstagramReelUrl } from '../utils/instagram'

gsap.registerPlugin(ScrollTrigger)

interface InstagramReelsShowcaseProps {
  id: string
  theme: 'chakri' | '9sfs'
  logo: string
  logoVariant: 'white' | 'dark'
  logoAlt: string
  heading: string
  tagline?: string
  subheading: string
  metaPills?: string[]
  instagramUrl: string
  instagramHandle: string
  ctaLabel: string
  internalRoute?: string
  internalLabel?: string
  reels: InstagramReelItem[]
}

const THEME_CONFIG = {
  chakri: {
    sectionBg: '#050a14',
    radialTop:
      'radial-gradient(ellipse 72% 52% at 18% 0%, rgba(249,115,22,0.16) 0%, rgba(7,22,43,0.92) 48%, rgba(5,10,20,1) 100%)',
    radialBottom:
      'radial-gradient(ellipse 58% 48% at 86% 100%, rgba(22,163,74,0.16) 0%, transparent 70%)',
    dividerTop: 'from-transparent via-orange-400/55 via-50% to-green-500/45',
    eyebrowText: 'text-orange-300',
    eyebrowRule: 'from-orange-400 to-green-400',
    accentGradient: 'from-orange-300 via-white to-green-300',
    ctaClass:
      'bg-white text-[#071a38] hover:bg-orange-50 shadow-[0_18px_40px_-18px_rgba(249,115,22,0.5)]',
    secondaryBtnClass:
      'border-white/20 bg-white/[0.05] text-white hover:border-orange-300/60 hover:bg-orange-500/15',
    activeRing: 'border-orange-400/80 shadow-[0_24px_65px_-20px_rgba(249,115,22,0.48)]',
    playBtnClass: 'bg-white/95 text-[#071a38] group-hover:bg-orange-500 group-hover:text-white',
    progressFill: 'from-orange-400 via-white to-green-400',
    featuredBadge: 'border-orange-300/50 bg-orange-500/25 text-orange-100',
    slotBorder: 'border-white/12 hover:border-orange-300/50',
    slotAccentText: 'text-orange-300',
    slotBgGradient:
      'linear-gradient(155deg, rgba(249,115,22,0.14) 0%, rgba(7,22,43,0.92) 48%, rgba(22,163,74,0.14) 100%)',
    tagBadge: 'border-orange-300/35 bg-orange-500/15 text-orange-200',
    spotColor: 'rgba(251, 146, 60, 0.24)',
    indexLabel: '01',
    slotLabels: [
      'Featured Conversations',
      'Stories & Perspectives',
      'Speaking Highlights',
      'Latest on Instagram',
    ],
  },
  '9sfs': {
    sectionBg: '#041024',
    radialTop:
      'radial-gradient(ellipse 74% 55% at 82% 0%, rgba(37,99,235,0.28) 0%, rgba(7,26,56,0.92) 52%, rgba(4,16,36,1) 100%)',
    radialBottom:
      'radial-gradient(ellipse 62% 50% at 14% 100%, rgba(26,86,219,0.22) 0%, transparent 72%)',
    dividerTop: 'from-transparent via-blue-400/55 to-transparent',
    eyebrowText: 'text-blue-300',
    eyebrowRule: 'from-blue-400 to-blue-200',
    accentGradient: 'from-white via-blue-100 to-blue-300',
    ctaClass:
      'bg-white text-[#071a38] hover:bg-blue-100 shadow-[0_18px_40px_-18px_rgba(37,99,235,0.65)]',
    secondaryBtnClass:
      'border-white/25 bg-white/[0.06] text-white hover:border-blue-300 hover:bg-blue-600/25',
    activeRing: 'border-blue-300/85 shadow-[0_24px_65px_-20px_rgba(37,99,235,0.62)]',
    playBtnClass: 'bg-white/95 text-[#071a38] group-hover:bg-[#2563eb] group-hover:text-white',
    progressFill: 'from-blue-500 via-blue-200 to-white',
    featuredBadge: 'border-blue-200/50 bg-blue-500/30 text-blue-100',
    slotBorder: 'border-white/14 hover:border-blue-300/55',
    slotAccentText: 'text-blue-300',
    slotBgGradient:
      'linear-gradient(155deg, rgba(37,99,235,0.22) 0%, rgba(7,26,56,0.95) 54%, rgba(4,16,36,0.99) 100%)',
    tagBadge: 'border-blue-300/35 bg-blue-500/15 text-blue-200',
    spotColor: 'rgba(94, 160, 255, 0.28)',
    indexLabel: '02',
    slotLabels: [
      'Basics to Brilliance',
      '9SFS 9-Step Method',
      '99 Communication Domains',
      'Latest on Instagram',
    ],
  },
}

export const InstagramReelsShowcase: React.FC<InstagramReelsShowcaseProps> = ({
  id,
  theme,
  logo,
  logoVariant,
  logoAlt,
  heading,
  tagline,
  subheading,
  metaPills,
  instagramUrl,
  instagramHandle,
  ctaLabel,
  internalRoute,
  internalLabel,
  reels,
}) => {
  const cfg = THEME_CONFIG[theme]
  const sectionRef = useRef<HTMLElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const previewCloseRef = useRef<HTMLButtonElement>(null)
  const lastPreviewTriggerRef = useRef<HTMLElement | null>(null)
  const reduced = usePrefersReducedMotion()

  const apiProxyConfigured = Boolean(import.meta.env.VITE_IG_REELS_PROXY_URL)

  // Published real reels ordered cleanly (featured surfaced first only if desired via order)
  const publishedReels = useMemo(
    () =>
      [...reels]
        .filter((r) => r.published && r.url.trim().length > 0)
        .sort((a, b) => a.order - b.order),
    [reels],
  )

  const hasRealReels = publishedReels.length > 0
  const displayCount = hasRealReels ? publishedReels.length : cfg.slotLabels.length

  const [activeIdx, setActiveIdx] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [previewReel, setPreviewReel] = useState<{ title: string; url: string; embedUrl: string } | null>(null)

  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0 })

  // Keep activeIdx in bounds when reels are edited/deleted in CMS
  useEffect(() => {
    if (activeIdx >= displayCount) setActiveIdx(0)
  }, [activeIdx, displayCount])

  // Pause automatic motion when section is outside the viewport (performance)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false)
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // GSAP staggered entrance
  useEffect(() => {
    if (reduced || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ir-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  // Calm continuous horizontal auto-scroll via requestAnimationFrame when visible & active
  useEffect(() => {
    if (reduced || isPaused || isHovered || isDragging || !isInView) return
    const scroller = scrollerRef.current
    if (!scroller) return

    let rafId = 0
    let lastTime = performance.now()
    const speedPxPerSec = theme === 'chakri' ? 28 : 25

    const step = (now: number) => {
      const dt = Math.min(48, now - lastTime) / 1000
      lastTime = now

      const maxScroll = scroller.scrollWidth - scroller.clientWidth
      if (maxScroll > 12) {
        scroller.scrollLeft += speedPxPerSec * dt
        if (scroller.scrollLeft >= maxScroll - 2) {
          scroller.scrollLeft = 0
        }
      }
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [reduced, isPaused, isHovered, isDragging, isInView, theme, displayCount])

  // Track active card index on scroll
  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const children = Array.from(scroller.children) as HTMLElement[]
    if (!children.length) return
    const center = scroller.scrollLeft + scroller.clientWidth * 0.35
    let bestIdx = 0
    let bestDist = Infinity
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center)
      if (dist < bestDist) {
        bestDist = dist
        bestIdx = idx
      }
    })
    setActiveIdx(bestIdx)
  }, [])

  const scrollToCard = useCallback(
    (idx: number) => {
      const scroller = scrollerRef.current
      if (!scroller) return
      const normalized = ((idx % displayCount) + displayCount) % displayCount
      setActiveIdx(normalized)
      const target = scroller.children[normalized] as HTMLElement | undefined
      if (target) {
        scroller.scrollTo({
          left: Math.max(0, target.offsetLeft - 24),
          behavior: reduced ? 'auto' : 'smooth',
        })
      }
    },
    [displayCount, reduced],
  )

  // Drag-to-scroll (mouse pointer)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    const scroller = scrollerRef.current
    if (!scroller) return
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: scroller.scrollLeft,
    }
    setIsDragging(true)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return
    const scroller = scrollerRef.current
    if (!scroller) return
    const dx = e.clientX - dragStateRef.current.startX
    scroller.scrollLeft = dragStateRef.current.startScrollLeft - dx * 1.15
  }

  const onPointerEnd = () => {
    if (!dragStateRef.current.active) return
    dragStateRef.current.active = false
    setIsDragging(false)
  }

  // Modal keyboard Escape & focus return
  useEffect(() => {
    if (!previewReel) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    previewCloseRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewReel(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      lastPreviewTriggerRef.current?.focus()
    }
  }, [previewReel])

  // Subtle 3D tilt helper for reel cards
  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === 'touch' || isDragging) return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 7
    const ry = (px - 0.5) * 8
    el.style.setProperty('--rmx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--rmy', `${(py * 100).toFixed(1)}%`)
    el.style.transform = `perspective(960px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.02)`
  }

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = ''
  }

  const progressPercent = displayCount > 0 ? ((activeIdx + 1) / displayCount) * 100 : 0

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="dark-surface relative overflow-hidden py-20 text-white lg:py-24"
      style={{ backgroundColor: cfg.sectionBg }}
    >
      {/* Atmospheric layered brand background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: cfg.radialTop }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: cfg.radialBottom }} />
      <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${cfg.dividerTop}`} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* =========================================
            BRAND HEADER + HONEST API STATUS + CTA
           ========================================= */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="ir-reveal flex flex-wrap items-center gap-3">
              <span className={`h-px w-8 bg-gradient-to-r ${cfg.eyebrowRule}`} aria-hidden="true" />
              <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.24em] ${cfg.eyebrowText}`}>
                Section {cfg.indexLabel} • Instagram Reels Showcase
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-300">
                <Instagram className="h-3 w-3" />
                {apiProxyConfigured ? 'Official Feed' : instagramHandle}
              </span>
            </div>

            <div className="ir-reveal mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              <LogoFrame src={logo} alt={logoAlt} variant={logoVariant} size="lg" className="shrink-0" />

              <div>
                <h2
                  id={`${id}-heading`}
                  className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.0] tracking-[-0.02em] text-white"
                >
                  {heading}
                </h2>
                {tagline && (
                  <p
                    className={`mt-2 bg-gradient-to-r ${cfg.accentGradient} bg-clip-text font-mono text-xs font-semibold uppercase tracking-[0.24em] text-transparent sm:text-sm`}
                  >
                    {tagline}
                  </p>
                )}
                <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  {subheading}
                </p>
              </div>
            </div>

            {metaPills && metaPills.length > 0 && (
              <div className="ir-reveal mt-6 flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-wider">
                {metaPills.map((pill) => (
                  <span
                    key={pill}
                    className={`rounded-full border px-3.5 py-1.5 ${cfg.tagBadge}`}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="ir-reveal flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] transition ${cfg.ctaClass}`}
            >
              <Instagram className="h-4 w-4" />
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              {internalRoute && internalLabel && (
                <Link
                  to={internalRoute}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${cfg.secondaryBtnClass}`}
                >
                  <span>{internalLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* =========================================
            CAROUSEL CONTROLS & PROGRESS BAR
           ========================================= */}
        <div className="ir-reveal mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-slate-300">
              <strong className="text-white">{String(activeIdx + 1).padStart(2, '0')}</strong> /{' '}
              {String(displayCount).padStart(2, '0')}
            </span>
            <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/15 sm:w-44">
              <div
                className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${cfg.progressFill}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:inline">
              {hasRealReels
                ? `${publishedReels.length} Featured Reel${publishedReels.length === 1 ? '' : 's'}`
                : `Official Account • ${instagramHandle}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!reduced && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? `Resume ${heading} carousel` : `Pause ${heading} carousel`}
                aria-pressed={isPaused}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-white/35 hover:text-white"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isPaused ? 'Play' : 'Pause'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollToCard(activeIdx - 1)}
              aria-label={`Previous ${heading} reel`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/40 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIdx + 1)}
              aria-label={`Next ${heading} reel`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/40 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* =========================================
            HORIZONTAL VERTICAL-REEL (9:16) CAROUSEL
           ========================================= */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false)
            onPointerEnd()
          }}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className={`ir-reveal no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-2 sm:gap-6 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {hasRealReels
            ? publishedReels.map((reel, idx) => {
                const parsed = parseInstagramReelUrl(reel.url)
                const safeThumb = reel.thumbnailUrl && isValidImageSrc(reel.thumbnailUrl)
                const isActive = idx === activeIdx

                return (
                  <article
                    key={reel.id}
                    onPointerMove={handleCardMove}
                    onPointerLeave={handleCardLeave}
                    className={`group relative flex aspect-[9/16] w-[240px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] border bg-[#071a38] transition-[transform,box-shadow,border-color] duration-300 sm:w-[266px] lg:w-[282px] ${
                      isActive ? cfg.activeRing : 'border-white/14 hover:border-white/35'
                    }`}
                  >
                    {/* Thumbnail or clean brand fallback plate (zero stock/fake images) */}
                    {safeThumb ? (
                      <img
                        src={reel.thumbnailUrl}
                        alt={reel.title || `${heading} Instagram Reel`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                        style={{ background: cfg.slotBgGradient }}
                      >
                        <LogoFrame src={logo} alt={logoAlt} variant={logoVariant} size="md" />
                        <p className={`mt-4 font-mono text-[10px] uppercase tracking-[0.2em] ${cfg.slotAccentText}`}>
                          {instagramHandle}
                        </p>
                      </div>
                    )}

                    {/* Specular mouse light overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(280px circle at var(--rmx, 50%) var(--rmy, 50%), ${cfg.spotColor}, transparent 68%)`,
                      }}
                    />

                    {/* Bottom & top scrim gradients */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/88"
                    />

                    {/* Top badge row */}
                    <div className="relative z-10 flex items-center justify-between gap-2 p-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                        <Instagram className="h-3 w-3" />
                        <span>Reel</span>
                      </span>
                      {reel.featured && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm ${cfg.featuredBadge}`}
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Centered sculptural Play button (opens real Instagram Reel) */}
                    <a
                      href={parsed?.canonicalUrl ?? reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open reel on Instagram: ${reel.title || heading}`}
                      className="relative z-10 mx-auto my-auto flex h-14 w-14 items-center justify-center rounded-full shadow-2xl backdrop-blur transition-transform duration-300 group-hover:scale-110"
                    >
                      <span
                        className={`flex h-full w-full items-center justify-center rounded-full transition-colors ${cfg.playBtnClass}`}
                      >
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </a>

                    {/* Bottom caption & actions */}
                    <div className="relative z-10 p-5">
                      <h3 className="line-clamp-2 font-display text-base font-bold leading-snug text-white">
                        {reel.title || `${heading} Reel`}
                      </h3>
                      {reel.notes && (
                        <p className="mt-1 line-clamp-2 text-xs text-slate-300">{reel.notes}</p>
                      )}

                      <div className="mt-3.5 flex items-center gap-2">
                        <a
                          href={parsed?.canonicalUrl ?? reel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#071a38]"
                        >
                          <span>Watch Reel</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {parsed && (
                          <button
                            type="button"
                            onClick={(e) => {
                              lastPreviewTriggerRef.current = e.currentTarget
                              setPreviewReel({
                                title: reel.title || `${heading} Reel`,
                                url: parsed.canonicalUrl,
                                embedUrl: parsed.embedUrl,
                              })
                            }}
                            aria-label={`Preview embed for ${reel.title || heading}`}
                            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                          >
                            Embed
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })
            : /* Honest, premium brand-styled vertical slots while no Reel URLs are imported yet */
              cfg.slotLabels.map((slotLabel, idx) => {
                const isActive = idx === activeIdx
                return (
                  <a
                    key={slotLabel}
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerMove={handleCardMove}
                    onPointerLeave={handleCardLeave}
                    className={`group relative flex aspect-[9/16] w-[240px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] border p-6 transition-[transform,box-shadow,border-color] duration-300 sm:w-[266px] lg:w-[282px] ${
                      isActive ? cfg.activeRing : cfg.slotBorder
                    }`}
                    style={{ background: cfg.slotBgGradient }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(280px circle at var(--rmx, 50%) var(--rmy, 50%), ${cfg.spotColor}, transparent 68%)`,
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/90">
                        <Instagram className="h-3 w-3" />
                        <span>{instagramHandle}</span>
                      </span>
                      <span className={`font-mono text-xs font-semibold ${cfg.slotAccentText}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                      <LogoFrame
                        src={logo}
                        alt={logoAlt}
                        variant={logoVariant}
                        size="md"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`mt-5 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 group-hover:scale-110 ${cfg.playBtnClass}`}
                      >
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </div>

                    <div className="relative z-10 border-t border-white/12 pt-4">
                      <p className={`font-mono text-[9.5px] uppercase tracking-[0.18em] ${cfg.slotAccentText}`}>
                        Live on Instagram
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-white">
                        {slotLabel}
                      </h3>
                      <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white/90 transition group-hover:text-white">
                        <span>Open {instagramHandle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </p>
                    </div>
                  </a>
                )
              })}
        </div>

        {/* Honest footnote when live API credentials are not connected */}
        {!hasRealReels && (
          <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-white/18 bg-white/[0.03] px-5 py-4 text-xs text-slate-300 sm:flex-row sm:items-center">
            <p className="leading-relaxed">
              Watch the latest reels directly on{' '}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline"
              >
                {instagramHandle}
              </a>
              .
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-white hover:text-[#071a38]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Open Instagram</span>
            </a>
          </div>
        )}
      </div>

      {/* =========================================
          OFFICIAL INSTAGRAM EMBED PREVIEW MODAL
          (Loads iframe ONLY on click — zero multi-autoplay)
         ========================================= */}
      {previewReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Instagram Reel embed preview: ${previewReel.title}`}
          className="fixed inset-0 z-[135] flex items-center justify-center bg-[#041024]/92 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewReel(null)
          }}
        >
          <div className="flex max-h-[92vh] w-full max-w-[440px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] px-5 py-3.5">
              <div className="min-w-0 pr-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a56db]">
                  Official Instagram Embed
                </p>
                <h3 className="truncate font-display text-sm font-bold text-[#071a38]">
                  {previewReel.title}
                </h3>
              </div>
              <button
                ref={previewCloseRef}
                type="button"
                onClick={() => setPreviewReel(null)}
                aria-label="Close reel preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d5e1f0] bg-[#f4f7fc] text-[#071a38] transition hover:bg-[#071a38] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-[540px] w-full overflow-auto bg-[#f4f7fc]">
              <iframe
                src={previewReel.embedUrl}
                title={previewReel.title}
                className="h-full w-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                loading="lazy"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#e2e8f0] bg-white px-5 py-3 text-xs">
              <span className="text-[#64748b]">Press Esc to close</span>
              <a
                href={previewReel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1440a8] hover:underline"
              >
                <span>Open on Instagram</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

