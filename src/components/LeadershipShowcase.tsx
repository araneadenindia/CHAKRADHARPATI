import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { AffiliationRole } from '../types/content'
import { usePrefersReducedMotion } from '../hooks/useMotion'

gsap.registerPlugin(ScrollTrigger)

interface LeadershipShowcaseProps {
  roles: AffiliationRole[]
  brandPhilosophyLabel: string
  brandPhilosophyQuote: string
  nineSfsBrandName: string
}

interface ShowcaseItem {
  id: string
  indexLabel: string
  role: string
  organization: string
  isFeaturedJci: boolean
  pillars?: string
}

const JCI_PILLARS = 'LEADERSHIP | ENTREPRENEURSHIP | COMMUNITY'

// Deterministic lightweight particle layout inside the signature JCI tile
const JCI_PARTICLES = [
  { left: '14%', bottom: '18%', size: 3, delay: '0s', duration: '5.4s' },
  { left: '28%', bottom: '32%', size: 2.5, delay: '1.3s', duration: '6.2s' },
  { left: '46%', bottom: '14%', size: 3.5, delay: '2.1s', duration: '5.8s' },
  { left: '68%', bottom: '26%', size: 2.5, delay: '0.7s', duration: '6.5s' },
  { left: '84%', bottom: '20%', size: 3, delay: '1.9s', duration: '5.2s' },
  { left: '78%', bottom: '44%', size: 2, delay: '3.1s', duration: '6.0s' },
  { left: '20%', bottom: '52%', size: 2.5, delay: '2.6s', duration: '5.7s' },
  { left: '58%', bottom: '48%', size: 2, delay: '0.4s', duration: '6.4s' },
]

function buildShowcaseSequence(roles: AffiliationRole[]): ShowcaseItem[] {
  const byId = new Map(roles.map((r) => [r.id, r]))
  const findByOrg = (needle: string) =>
    roles.find((r) => r.organization.toLowerCase().includes(needle.toLowerCase()))

  // Exact mandated sequence 01–06 (with JCI President strictly as #02)
  const orderedRaw: Array<{ entry: AffiliationRole | undefined; fallbackRole: string; fallbackOrg: string; isJci?: boolean }> = [
    {
      entry: byId.get('r1') ?? findByOrg('9sfs'),
      fallbackRole: 'FOUNDER & CEO',
      fallbackOrg: '9SFS EDUPRO / 9SFS Training Hub',
    },
    {
      entry: byId.get('r6') ?? findByOrg('jci'),
      fallbackRole: 'PRESIDENT',
      fallbackOrg: 'JCI Rajamahendravaram Startups',
      isJci: true,
    },
    {
      entry: byId.get('r2') ?? findByOrg('harshateja'),
      fallbackRole: 'MANAGING DIRECTOR',
      fallbackOrg: 'Harshateja English Medium School',
    },
    {
      entry: byId.get('r3') ?? findByOrg('gompsma'),
      fallbackRole: 'SECRETARY',
      fallbackOrg: "Gokavaram Mandal Private Schools Managements' Association (GOMPSMA)",
    },
    {
      entry: byId.get('r4') ?? findByOrg('appusma'),
      fallbackRole: 'EXECUTIVE COMMITTEE MEMBER',
      fallbackOrg: 'APPUSMA',
    },
    {
      entry: byId.get('r5') ?? findByOrg('manavooru'),
      fallbackRole: 'SECRETARY',
      fallbackOrg: 'Manavooru Welfare Society',
    },
  ]

  return orderedRaw.map((slot, i) => ({
    id: slot.entry?.id ?? `ls-${i + 1}`,
    indexLabel: String(i + 1).padStart(2, '0'),
    role: slot.entry?.role ?? slot.fallbackRole,
    organization: slot.entry?.organization ?? slot.fallbackOrg,
    isFeaturedJci: Boolean(slot.isJci),
    pillars: slot.isJci ? JCI_PILLARS : undefined,
  }))
}

interface TileProps {
  item: ShowcaseItem
  isActive: boolean
  isClone?: boolean
  onSelect: () => void
  reduced: boolean
}

const LeadershipTile: React.FC<TileProps> = ({ item, isActive, isClone = false, onSelect, reduced }) => {
  const tileRef = useRef<HTMLButtonElement>(null)

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced || e.pointerType === 'touch') return
    const el = tileRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * (item.isFeaturedJci ? 10 : 8)
    const ry = (px - 0.5) * (item.isFeaturedJci ? 12 : 9)
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    el.style.setProperty('--spot-opacity', '1')
    el.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px) scale(${item.isFeaturedJci ? 1.03 : 1.02})`
  }

  const handlePointerLeave = () => {
    const el = tileRef.current
    if (!el) return
    el.style.setProperty('--spot-opacity', '0')
    el.style.transform = ''
  }

  if (item.isFeaturedJci) {
    /* =======================================================
       SIGNATURE FEATURE TILE — #02 PRESIDENT
       JCI RAJAMAHENDRAVARAM STARTUPS
       ======================================================= */
    return (
      <button
        ref={tileRef}
        type="button"
        onClick={onSelect}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        tabIndex={isClone ? -1 : 0}
        aria-hidden={isClone || undefined}
        aria-pressed={!isClone ? isActive : undefined}
        aria-label={`Featured role ${item.indexLabel}: ${item.role}, ${item.organization}`}
        className={`ls-tile ls-tile-jci group relative flex h-[340px] w-[340px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[32px] p-[1.5px] text-left sm:h-[378px] sm:w-[378px] ${
          isActive
            ? 'shadow-[0_32px_90px_-16px_rgba(37,99,235,0.72),0_0_0_1px_rgba(147,197,253,0.45)]'
            : 'shadow-[0_26px_70px_-20px_rgba(37,99,235,0.52)] hover:shadow-[0_34px_95px_-16px_rgba(59,130,246,0.76)]'
        }`}
      >
        {/* Rotating electric-blue conic border illumination */}
        <span
          aria-hidden="true"
          className="ls-jci-border-glow pointer-events-none absolute -inset-[45%]"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(14,52,120,0.4) 0deg, rgba(37,99,235,0.95) 60deg, rgba(219,234,254,1) 92deg, rgba(59,130,246,0.9) 132deg, rgba(14,52,120,0.35) 210deg, rgba(94,160,255,0.85) 300deg, rgba(14,52,120,0.4) 360deg)',
          }}
        />

        {/* Inner deep royal-navy layered chamber */}
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[30.5px] p-7 sm:p-8"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgba(37,99,235,0.42) 0%, rgba(12,38,80,0.96) 52%, rgba(4,16,36,0.99) 100%)',
          }}
        >
          {/* Architectural inner fine grid */}
          <div
            aria-hidden="true"
            className="bg-navy-grid pointer-events-none absolute inset-0 opacity-45"
          />

          {/* 3 Concentric Animated Orbital Energy Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 sm:h-[326px] sm:w-[326px]"
          >
            {/* Outer dashed pulse arc */}
            <svg
              viewBox="0 0 320 320"
              className="ls-ring-pulse-cw absolute inset-0 h-full w-full opacity-55"
              fill="none"
            >
              <circle
                cx="160"
                cy="160"
                r="148"
                stroke="rgba(147,197,253,0.35)"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
              <circle cx="160" cy="12" r="3.5" fill="#93c5fd" />
              <circle cx="308" cy="160" r="2.5" fill="#60a5fa" />
            </svg>

            {/* Mid counter-rotating energy ring */}
            <svg
              viewBox="0 0 320 320"
              className="ls-ring-ccw absolute inset-0 h-full w-full opacity-80"
              fill="none"
            >
              <circle
                cx="160"
                cy="160"
                r="116"
                stroke="rgba(94,160,255,0.28)"
                strokeWidth="1.1"
              />
              <path
                d="M 160 44 A 116 116 0 0 1 268 118"
                stroke="url(#jciArcA)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 160 276 A 116 116 0 0 1 56 208"
                stroke="url(#jciArcB)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="jciArcA" x1="160" y1="44" x2="268" y2="118">
                  <stop offset="0%" stopColor="#dbeafe" stopOpacity="1" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="jciArcB" x1="160" y1="276" x2="56" y2="208">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner crisp rotating ring */}
            <svg
              viewBox="0 0 320 320"
              className="ls-ring-cw absolute inset-0 h-full w-full opacity-60"
              fill="none"
            >
              <circle
                cx="160"
                cy="160"
                r="82"
                stroke="rgba(191,219,254,0.26)"
                strokeWidth="1"
                strokeDasharray="32 18"
              />
              <circle cx="160" cy="78" r="2.8" fill="#ffffff" />
            </svg>

            {/* 3D gyroscopic tilted wire plane */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '600px' }}>
              <div className="ls-prism-orbit h-[210px] w-[210px] rounded-full border border-blue-200/30 shadow-[0_0_24px_rgba(96,165,250,0.22)]" />
            </div>
          </div>

          {/* Subtle floating blue-white particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {JCI_PARTICLES.map((pt, idx) => (
              <span
                key={idx}
                className="ls-particle absolute rounded-full bg-blue-100 shadow-[0_0_8px_rgba(147,197,253,0.9)]"
                style={{
                  left: pt.left,
                  bottom: pt.bottom,
                  width: `${pt.size}px`,
                  height: `${pt.size}px`,
                  animationDelay: pt.delay,
                  animationDuration: pt.duration,
                }}
              />
            ))}
          </div>

          {/* Diagonal sweeping light streak */}
          <span
            aria-hidden="true"
            className="ls-jci-streak pointer-events-none absolute inset-y-0 left-0 w-1/2"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(191,219,254,0.22) 50%, rgba(255,255,255,0) 100%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Mouse-following specular spotlight */}
          <span aria-hidden="true" className="ls-tile-spotlight pointer-events-none absolute inset-0 rounded-[30.5px]" />

          {/* Top Row: Sequence + Featured label */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-200">
              {item.indexLabel}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/45 bg-blue-500/25 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-200 shadow-[0_0_8px_#bfdbfe]" />
              Featured Role
            </span>
          </div>

          {/* Center Monumental Typography */}
          <div className="relative z-10 my-auto py-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.34em] text-blue-200 sm:text-[13px]">
              PRESIDENT
            </p>
            <h3 className="mt-2.5 font-display font-extrabold leading-[1.05] tracking-[-0.015em] text-white drop-shadow-[0_6px_26px_rgba(37,99,235,0.65)]">
              <span className="block text-[2rem] leading-none sm:text-[2.25rem]">JCI</span>
              <span className="mt-1 block bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-[1.24rem] tracking-[-0.01em] text-transparent sm:text-[1.48rem]">
                RAJAMAHENDRAVARAM
              </span>
              <span className="mt-0.5 block text-[1.75rem] leading-[1.05] text-white sm:text-[2rem]">
                STARTUPS
              </span>
            </h3>
            <div className="mt-4 h-[1.5px] w-16 bg-gradient-to-r from-white via-blue-300 to-transparent" />
          </div>

          {/* Bottom Pillar Rule */}
          <div className="relative z-10 border-t border-blue-200/25 pt-3.5">
            <p className="font-mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-blue-100/95 sm:text-[9.5px] sm:tracking-[0.14em]">
              {JCI_PILLARS}
            </p>
          </div>
        </div>
      </button>
    )
  }

  /* =======================================================
     ARCHITECTURAL SQUARE MONOLITH TILES (#01, #03–#06)
     ======================================================= */
  return (
    <button
      ref={tileRef}
      type="button"
      onClick={onSelect}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      tabIndex={isClone ? -1 : 0}
      aria-hidden={isClone || undefined}
      aria-pressed={!isClone ? isActive : undefined}
      aria-label={`Leadership role ${item.indexLabel}: ${item.role}, ${item.organization}`}
      className={`ls-tile group relative flex h-[284px] w-[284px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border p-6 text-left sm:h-[304px] sm:w-[304px] sm:p-7 ${
        isActive
          ? 'border-blue-400/75 bg-[#0c2650] shadow-[0_24px_60px_-20px_rgba(37,99,235,0.48)]'
          : 'border-white/14 bg-white/[0.04] hover:border-blue-300/45 hover:bg-[#0c2650]/75'
      }`}
    >
      {/* Subtle top-left architectural crosshair ticks */}
      <span aria-hidden="true" className="pointer-events-none absolute right-5 top-5 h-3 w-3 border-r border-t border-blue-300/30 transition-colors group-hover:border-blue-300/75" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 h-3 w-3 border-b border-l border-blue-300/20 transition-colors group-hover:border-blue-300/60" />

      {/* Monumental translucent background index numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-3 select-none font-display text-[7.5rem] font-extrabold leading-none text-white/[0.035] transition-colors duration-500 group-hover:text-blue-300/[0.08]"
      >
        {item.indexLabel}
      </span>

      {/* Mouse-following specular spotlight */}
      <span aria-hidden="true" className="ls-tile-spotlight pointer-events-none absolute inset-0 rounded-[26px]" />

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`font-mono text-xs font-semibold tracking-[0.2em] ${
            isActive ? 'text-blue-200' : 'text-blue-300/85'
          }`}
        >
          {item.indexLabel}
        </span>
        <span
          className={`h-[1.5px] transition-all duration-300 ${
            isActive
              ? 'w-12 bg-gradient-to-r from-blue-300 to-transparent'
              : 'w-6 bg-white/25 group-hover:w-10 group-hover:bg-blue-300/70'
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Center Role & Organization */}
      <div className="relative z-10 my-auto py-2">
        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-blue-300">
          {item.role}
        </p>
        <h3 className="mt-3 font-display text-[1.15rem] font-bold leading-[1.24] tracking-[-0.01em] text-white sm:text-[1.26rem]">
          {item.organization}
        </h3>
      </div>

      {/* Subtle footer action line */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-300/85 transition-colors group-hover:text-blue-100">
          {isActive ? 'Active Position' : 'Explore Role'}
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            isActive ? 'bg-blue-300 shadow-[0_0_8px_#93c5fd]' : 'bg-white/25 group-hover:bg-blue-300'
          }`}
          aria-hidden="true"
        />
      </div>
    </button>
  )
}

export const LeadershipShowcase: React.FC<LeadershipShowcaseProps> = ({
  roles,
  brandPhilosophyLabel,
  brandPhilosophyQuote,
  nineSfsBrandName,
}) => {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const mobileScrollerRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const jciPulseRef = useRef<HTMLDivElement>(null)
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null)
  const reduced = usePrefersReducedMotion()

  const items = useMemo(() => buildShowcaseSequence(roles), [roles])

  // Start spotlight directly on #02 (JCI Rajamahendravaram Startups)
  const [activeIdx, setActiveIdx] = useState<number>(1)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const [isHovered, setIsHovered] = useState<boolean>(false)

  const activeItem = items[activeIdx] ?? items[0]

  // Seamless desktop infinite loop marquee powered by GSAP
  useEffect(() => {
    if (reduced) return
    const track = trackRef.current
    if (!track) return

    const ctx = gsap.context(() => {
      // Shift by exactly -50% (one full copy of the 6 tiles) seamlessly
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 46,
        ease: 'none',
        repeat: -1,
      })
      marqueeTweenRef.current = tween
    }, sectionRef)

    return () => {
      marqueeTweenRef.current?.kill()
      marqueeTweenRef.current = null
      ctx.revert()
    }
  }, [reduced, items.length])

  // Smoothly decelerate/resume marquee on hover or pause button
  useEffect(() => {
    const tween = marqueeTweenRef.current
    if (!tween) return
    const targetScale = isPaused || isHovered ? 0 : 1
    gsap.to(tween, {
      timeScale: targetScale,
      duration: 0.65,
      ease: 'power2.out',
      overwrite: true,
    })
  }, [isPaused, isHovered])

  // ScrollTrigger cinematic entrance, subtle parallax & exit drift
  useEffect(() => {
    if (reduced || !sectionRef.current) return
    const el = sectionRef.current

    const ctx = gsap.context(() => {
      // Staggered intro header reveal
      gsap.fromTo(
        '.ls-intro-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        },
      )

      // Entrance reveal of the kinetic stage
      gsap.fromTo(
        '.ls-stage-reveal',
        { opacity: 0, y: 34, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 74%',
            once: true,
          },
        },
      )

      // Scroll-linked parallax on ambient navy aura & grid
      gsap.fromTo(
        '.ls-bg-aura',
        { y: -42, opacity: 0.55 },
        {
          y: 52,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      )

      gsap.to('.ls-bg-grid-layer', {
        y: 36,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [reduced])

  // Cinematic active-card spotlight transition (extra dramatic for JCI President #02)
  useEffect(() => {
    if (reduced || !spotlightRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ls-spot-anim',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
      if (activeItem.isFeaturedJci && jciPulseRef.current) {
        gsap.fromTo(
          jciPulseRef.current,
          { xPercent: -100, opacity: 0.85 },
          { xPercent: 180, opacity: 0, duration: 1.05, ease: 'power3.out' },
        )
      }
    }, spotlightRef)
    return () => ctx.revert()
  }, [activeIdx, activeItem.isFeaturedJci, reduced])

  const selectIndex = useCallback((idx: number) => {
    const normalized = ((idx % items.length) + items.length) % items.length
    setActiveIdx(normalized)

    // Smoothly scroll mobile carousel to the selected tile if visible
    const scroller = mobileScrollerRef.current
    if (scroller && window.innerWidth < 1024) {
      const target = scroller.children[normalized] as HTMLElement | undefined
      if (target) {
        const left = target.offsetLeft - (scroller.clientWidth - target.clientWidth) / 2
        scroller.scrollTo({ left: Math.max(0, left), behavior: reduced ? 'auto' : 'smooth' })
      }
    }
  }, [items.length, reduced])

  return (
    <section
      ref={sectionRef}
      id="leadership-showcase"
      aria-labelledby="leadership-heading"
      className="dark-surface relative overflow-hidden bg-[#041024] py-20 text-white lg:py-26"
    >
      {/* Layered deep navy + royal electric blue backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(26,86,219,0.22) 0%, rgba(7,26,56,0.92) 52%, rgba(4,16,36,1) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="ls-bg-grid-layer bg-navy-grid pointer-events-none absolute -inset-y-12 inset-x-0 opacity-55"
      />
      <div
        aria-hidden="true"
        className="ls-bg-aura pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[90px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37,99,235,0.34) 0%, rgba(19,53,107,0.18) 45%, transparent 75%)',
        }}
      />

      {/* Crisp hairline top & bottom editorial dividers */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <div className="relative z-10">
        {/* =========================================
            INTRO HEADER & TELEMETRY CONTROLS
           ========================================= */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="ls-intro-item flex items-center gap-3">
                <span className="h-px w-10 bg-gradient-to-r from-blue-400 to-blue-200" aria-hidden="true" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-blue-300">
                  Leadership &amp; Community Service
                </p>
              </div>

              <h2
                id="leadership-heading"
                className="ls-intro-item ls-quote-shimmer mt-4 bg-gradient-to-r from-white via-[#dbeafe] to-[#93c5fd] bg-clip-text font-serif text-[clamp(2.6rem,5.4vw,4.4rem)] font-normal italic leading-[1.04] tracking-tight text-transparent"
              >
                “{brandPhilosophyQuote}”
              </h2>

              <p className="ls-intro-item mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-200/85">
                {brandPhilosophyLabel} — {nineSfsBrandName}
              </p>
            </div>

            {/* Minimal Control Dock */}
            <div className="ls-intro-item flex flex-wrap items-center gap-3">
              <div className="flex items-baseline gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 backdrop-blur-sm">
                <span className="font-mono text-base font-bold text-white">
                  {activeItem.indexLabel}
                </span>
                <span className="font-mono text-[11px] text-blue-300/75">/ 0{items.length}</span>
              </div>

              {!reduced && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume automatic showcase scroll' : 'Pause automatic showcase scroll'}
                  aria-pressed={isPaused}
                  className="hidden cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-blue-100 backdrop-blur-sm transition hover:border-blue-300/60 hover:bg-blue-600/20 hover:text-white lg:inline-flex"
                >
                  {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  <span>{isPaused ? 'Resume' : 'Pause'}</span>
                </button>
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIdx - 1)}
                  aria-label="Previous leadership position"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white backdrop-blur-sm transition hover:border-blue-300/65 hover:bg-blue-600/30"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(activeIdx + 1)}
                  aria-label="Next leadership position"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white backdrop-blur-sm transition hover:border-blue-300/65 hover:bg-blue-600/30"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            DESKTOP: CONTINUOUS GSAP INFINITE MARQUEE
            (Pauses gracefully on hover / focus / button)
           ========================================= */}
        <div
          className="ls-stage-reveal ls-edge-mask mt-12 hidden overflow-hidden py-10 lg:block"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        >
          <div
            ref={trackRef}
            className={`flex w-max items-center ${reduced ? 'mx-auto flex-wrap justify-center gap-6' : ''}`}
          >
            {/* Primary Sequence (01–06) */}
            <div className="flex shrink-0 items-center gap-7 pr-7">
              {items.map((item, idx) => (
                <LeadershipTile
                  key={`a-${item.id}`}
                  item={item}
                  isActive={activeIdx === idx}
                  onSelect={() => selectIndex(idx)}
                  reduced={reduced}
                />
              ))}
            </div>

            {/* Seamless Loop Clone Sequence (01–06) */}
            {!reduced && (
              <div className="flex shrink-0 items-center gap-7 pr-7" aria-hidden="true">
                {items.map((item, idx) => (
                  <LeadershipTile
                    key={`b-${item.id}`}
                    item={item}
                    isActive={activeIdx === idx}
                    isClone
                    onSelect={() => selectIndex(idx)}
                    reduced={reduced}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* =========================================
            TABLET & MOBILE: TOUCH SNAP CAROUSEL
           ========================================= */}
        <div className="ls-stage-reveal mt-10 lg:hidden">
          <div
            ref={mobileScrollerRef}
            className="no-scrollbar flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 py-6 sm:px-8"
          >
            {items.map((item, idx) => (
              <div key={`m-${item.id}`} className="snap-center">
                <LeadershipTile
                  item={item}
                  isActive={activeIdx === idx}
                  onSelect={() => selectIndex(idx)}
                  reduced={reduced}
                />
              </div>
            ))}
          </div>
          <p className="mt-1 px-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-blue-200/70">
            Swipe to explore all 6 roles
          </p>
        </div>

        {/* =========================================
            ACTIVE SPOTLIGHT STAGE + INDEX STRIP
           ========================================= */}
        <div className="mx-auto mt-4 max-w-7xl px-5 sm:px-8 lg:px-10">
          <div
            ref={spotlightRef}
            aria-live="polite"
            className={`relative overflow-hidden rounded-[28px] border p-6 transition-colors duration-500 sm:p-9 ${
              activeItem.isFeaturedJci
                ? 'border-blue-300/45 bg-gradient-to-br from-[#0e3274]/95 via-[#092049]/95 to-[#041024]/98 shadow-[0_24px_70px_-24px_rgba(37,99,235,0.6)]'
                : 'border-white/12 bg-white/[0.035]'
            }`}
          >
            {/* Cinematic light sweep pulse triggered when JCI President becomes active */}
            <div
              ref={jciPulseRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(147,197,253,0.34) 50%, rgba(255,255,255,0) 100%)',
                transform: 'skewX(-20deg)',
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-5 sm:gap-7">
                {/* Active Orbital Emblem Numeral */}
                <div
                  className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border sm:h-20 sm:w-20 ${
                    activeItem.isFeaturedJci
                      ? 'border-blue-200/55 bg-blue-600/30 shadow-[0_0_32px_rgba(59,130,246,0.55)]'
                      : 'border-white/15 bg-white/[0.05]'
                  }`}
                >
                  {activeItem.isFeaturedJci && (
                    <span
                      aria-hidden="true"
                      className="ls-ring-cw absolute -inset-2 rounded-full border border-dashed border-blue-300/55"
                    />
                  )}
                  <span className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {activeItem.indexLabel}
                  </span>
                </div>

                <div>
                  <div className="ls-spot-anim flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-300">
                      {activeItem.role}
                    </span>
                    {activeItem.isFeaturedJci && (
                      <span className="rounded-full border border-blue-200/40 bg-blue-500/25 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white">
                        Signature Highlight
                      </span>
                    )}
                  </div>

                  <h3 className="ls-spot-anim mt-1.5 font-display text-[clamp(1.18rem,3.3vw,2rem)] font-bold leading-tight tracking-tight text-white">
                    {activeItem.isFeaturedJci
                      ? 'JCI RAJAMAHENDRAVARAM STARTUPS'
                      : activeItem.organization}
                  </h3>

                  {activeItem.pillars && (
                    <p className="ls-spot-anim mt-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-blue-200 sm:text-[11px]">
                      {activeItem.pillars}
                    </p>
                  )}
                </div>
              </div>

              {/* Active status indicator */}
              <div className="ls-spot-anim shrink-0 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Sequence Position
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-blue-100">
                  Position {activeItem.indexLabel} of 0{items.length}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 6-Position Selector Strip */}
          <div
            role="tablist"
            aria-label="Select leadership role"
            className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {items.map((item, idx) => {
              const active = idx === activeIdx
              return (
                <button
                  key={`sel-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => selectIndex(idx)}
                  className={`group relative cursor-pointer overflow-hidden rounded-xl border px-3.5 py-3 text-left transition ${
                    active
                      ? item.isFeaturedJci
                        ? 'border-blue-300/75 bg-blue-600/28 text-white shadow-[0_8px_28px_-12px_rgba(37,99,235,0.75)]'
                        : 'border-blue-400/55 bg-white/[0.09] text-white'
                      : item.isFeaturedJci
                        ? 'border-blue-400/30 bg-blue-950/55 text-blue-100 hover:border-blue-300/60 hover:bg-blue-900/50'
                        : 'border-white/10 bg-white/[0.025] text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                      active
                        ? 'bg-gradient-to-r from-blue-400 via-white to-blue-400 opacity-100'
                        : 'opacity-0'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-blue-300">
                      {item.indexLabel}
                    </span>
                    {item.isFeaturedJci && (
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-300 shadow-[0_0_6px_#93c5fd]" />
                    )}
                  </div>
                  <p className="mt-1 truncate text-[11px] font-semibold tracking-tight">
                    {item.role}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
