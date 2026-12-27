import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { usePrefersReducedMotion } from '../hooks/useMotion'

interface CinematicPreloaderProps {
  onComplete: () => void
}

const FIRST_NAME = 'CHAKRADHAR'
const LAST_NAME = 'PATI'

export const CinematicPreloader: React.FC<CinematicPreloaderProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const finishedRef = useRef(false)
  const reduced = usePrefersReducedMotion()

  const finish = (instant = false) => {
    if (finishedRef.current) return
    finishedRef.current = true
    timelineRef.current?.kill()

    if (instant || reduced || !rootRef.current) {
      onComplete()
      return
    }

    gsap.to(rootRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 0.52,
      ease: 'power3.inOut',
      onComplete,
    })
  }

  useEffect(() => {
    if (reduced) {
      const id = window.setTimeout(() => finish(true), 60)
      return () => window.clearTimeout(id)
    }

    // Subtle floating blue-white dust particles
    const canvas = canvasRef.current
    let rafId = 0
    if (canvas) {
      const ctx = canvas.getContext('2d')
      const resize = () => {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
      resize()
      window.addEventListener('resize', resize)

      const count = Math.min(44, Math.floor(window.innerWidth / 34))
      const particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.65 + 0.45,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -Math.random() * 0.34 - 0.08,
        alpha: Math.random() * 0.48 + 0.14,
      }))

      const tick = () => {
        if (!ctx) return
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -8) {
            p.y = canvas.height + 8
            p.x = Math.random() * canvas.width
          }
          if (p.x < -8) p.x = canvas.width + 8
          if (p.x > canvas.width + 8) p.x = -8
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(170, 212, 255, ${p.alpha})`
          ctx.fill()
        }
        rafId = requestAnimationFrame(tick)
      }
      tick()

      const cleanupCanvas = () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', resize)
      }

      const root = rootRef.current
      if (root) {
        const gctx = gsap.context(() => {
          const tl = gsap.timeline({
            onComplete: () => finish(false),
          })
          timelineRef.current = tl

          tl.fromTo(
            '.pl-glow',
            { opacity: 0, scale: 0.72 },
            { opacity: 1, scale: 1.05, duration: 1.1, ease: 'power2.out' },
            0,
          )
            .fromTo(
              '.pl-rule',
              { scaleX: 0, opacity: 0 },
              { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power3.inOut' },
              0.08,
            )
            .fromTo(
              '.pl-echo',
              { opacity: 0, letterSpacing: '0.28em' },
              { opacity: 0.16, letterSpacing: '0.12em', duration: 1.05, ease: 'power3.out' },
              0.12,
            )
            .fromTo(
              '.pl-char',
              { opacity: 0, y: 38, rotateX: -28 },
              {
                opacity: 1,
                y: 0,
                rotateX: 0,
                duration: 0.68,
                stagger: 0.032,
                ease: 'power4.out',
              },
              0.18,
            )
            .fromTo(
              '.pl-sub',
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
              0.78,
            )
            .fromTo(
              '.pl-bar',
              { scaleX: 0 },
              { scaleX: 1, duration: 1.25, ease: 'power2.inOut' },
              0.42,
            )
            .to(
              '.pl-stage',
              { y: -14, duration: 0.45, ease: 'power2.in' },
              1.92,
            )
        }, root)

        const onKey = (e: KeyboardEvent) => {
          if (e.key === 'Escape') finish(false)
        }
        window.addEventListener('keydown', onKey)

        return () => {
          cleanupCanvas()
          gctx.revert()
          window.removeEventListener('keydown', onKey)
        }
      }
      return cleanupCanvas
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Chakradhar Pati portfolio"
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden bg-[#041024] text-white"
    >
      {/* Subtle architectural grid */}
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Controlled blue-white volumetric illumination */}
      <div
        className="pl-glow pointer-events-none absolute h-[520px] w-[860px] rounded-full opacity-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.34) 0%, rgba(19, 53, 107, 0.16) 42%, rgba(4, 16, 36, 0) 74%)',
          filter: 'blur(18px)',
        }}
      />

      {/* Subtle particles */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Skip control */}
      <button
        type="button"
        onClick={() => finish(false)}
        className="absolute right-6 top-6 z-20 cursor-pointer rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-100/90 transition hover:border-blue-300/60 hover:bg-white/10 hover:text-white focus-visible:outline-blue-300"
      >
        Skip Intro
      </button>

      {/* Main layered typographic stage */}
      <div className="pl-stage relative z-10 flex w-full max-w-6xl flex-col items-center px-6 text-center">
        <div className="pl-rule mb-7 h-px w-24 origin-center bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

        {/* Dimensional outer echo title */}
        <div className="relative flex flex-col items-center" style={{ perspective: '900px' }}>
          <div
            aria-hidden="true"
            className="pl-echo pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center font-display text-[clamp(2.8rem,9.2vw,7.8rem)] font-extrabold leading-[0.9] tracking-[0.12em] text-transparent"
            style={{
              WebkitTextStroke: '1px rgba(147, 197, 253, 0.55)',
              transform: 'translate3d(0, 6px, -60px) scale(1.06)',
            }}
          >
            <span>{FIRST_NAME}</span>
            <span>{LAST_NAME}</span>
          </div>

          {/* Foreground razor-sharp title with light sweep mask */}
          <h1 className="relative overflow-hidden font-display text-[clamp(2.45rem,8vw,6.7rem)] font-extrabold leading-[0.94] tracking-[0.06em] text-white drop-shadow-[0_10px_40px_rgba(37,99,235,0.45)]">
            <span className="sr-only">CHAKRADHAR PATI</span>
            <span aria-hidden="true" className="block">
              {FIRST_NAME.split('').map((ch, idx) => (
                <span
                  key={`f-${idx}`}
                  className="pl-char inline-block bg-gradient-to-b from-white via-[#eef5ff] to-[#93c5fd] bg-clip-text text-transparent"
                >
                  {ch}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="mt-1 block tracking-[0.16em]">
              {LAST_NAME.split('').map((ch, idx) => (
                <span
                  key={`l-${idx}`}
                  className="pl-char inline-block bg-gradient-to-b from-white via-[#dbeafe] to-[#60a5fa] bg-clip-text text-transparent"
                >
                  {ch}
                </span>
              ))}
            </span>

            {/* Controlled diagonal light sweep */}
            <span
              aria-hidden="true"
              className="preloader-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(219,234,254,0.52) 50%, rgba(255,255,255,0) 100%)',
                mixBlendMode: 'screen',
              }}
            />
          </h1>
        </div>

        <div className="pl-sub mt-7 flex flex-col items-center gap-1.5 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-200 sm:text-xs">
            Founder &amp; CEO - 9SFS
          </p>
          <p className="font-sans text-xs font-medium tracking-[0.04em] text-blue-100/90 sm:text-sm">
            Life &amp; LIFE & LEADERSHIP STRATEGIST | Entrepreneurial Mentor | Corporate Trainer
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-blue-300/85 sm:text-[11px]">
            Entrepreneur | Educationalist
          </p>
        </div>

        {/* Minimal hairline progress rule */}
        <div className="mt-8 h-[1.5px] w-44 overflow-hidden rounded-full bg-white/15">
          <div className="pl-bar h-full w-full origin-left bg-gradient-to-r from-blue-500 via-blue-200 to-white" />
        </div>
      </div>
    </div>
  )
}
