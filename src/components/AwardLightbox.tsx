import React, { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { AwardItem } from '../types/content'

interface AwardLightboxProps {
  awards: AwardItem[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
  triggerRef?: React.RefObject<HTMLElement | null>
}

export const AwardLightbox: React.FC<AwardLightboxProps> = ({
  awards,
  activeIndex,
  onClose,
  onNavigate,
  triggerRef,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const isOpen = activeIndex !== null && awards[activeIndex] !== undefined
  const active = isOpen ? awards[activeIndex] : null

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % awards.length)
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + awards.length) % awards.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerRef?.current?.focus()
    }
  }, [isOpen, activeIndex, awards.length, onClose, onNavigate, triggerRef])

  if (!isOpen || !active || activeIndex === null) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="award-lightbox-title"
      aria-describedby="award-lightbox-caption"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#041024]/92 p-4 backdrop-blur-md sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#071a38] shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-blue-500/20 px-3 py-1 font-mono text-[11px] font-medium text-blue-200">
              {String(activeIndex + 1).padStart(2, '0')} / {String(awards.length).padStart(2, '0')}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300 sm:inline">
              Awards &amp; Recognition Archive
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/15 focus-visible:outline-blue-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#041024] p-4 sm:p-8">
          {awards.length > 1 && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + awards.length) % awards.length)}
              aria-label="Previous recognition photo"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#071a38]/85 text-white backdrop-blur transition hover:bg-blue-600 focus-visible:outline-blue-300 sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <div
            className={`flex max-h-[56vh] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0c2650]/40 p-2 ${
              active.isLowResOriginal ? 'max-w-[520px]' : 'w-full'
            }`}
          >
            <img
              src={active.image}
              alt={active.alt}
              className="max-h-[54vh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>

          {awards.length > 1 && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % awards.length)}
              aria-label="Next recognition photo"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#071a38]/85 text-white backdrop-blur transition hover:bg-blue-600 focus-visible:outline-blue-300 sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Caption Plate */}
        <div className="border-t border-white/10 bg-white px-6 py-5 text-[#071a38] sm:px-8 sm:py-6">
          <div className="flex flex-wrap items-center gap-3">
            <h3
              id="award-lightbox-title"
              className="font-display text-xl font-bold tracking-tight text-[#071a38] sm:text-2xl"
            >
              {active.title}
            </h3>
            {active.year && (
              <span className="rounded-full bg-[#eef4ff] px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#1440a8]">
                {active.year}
              </span>
            )}
          </div>
          <p id="award-lightbox-caption" className="mt-1.5 text-sm leading-relaxed text-[#334155] sm:text-base">
            {active.caption}
          </p>
          {active.isLowResOriginal && (
            <p className="mt-2 font-mono text-[11px] text-[#64748b]">
              Displayed at balanced archival framing to preserve the supplied original photograph (441×287 px).
            </p>
          )}
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
            Keyboard: ← / → to browse • Esc to close
          </p>
        </div>
      </div>
    </div>
  )
}
