import React, { useRef, useState } from 'react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import type { AwardItem } from '../types/content'
import { AwardLightbox } from './AwardLightbox'

interface AwardsGalleryProps {
  awards: AwardItem[]
  showViewAllLink?: boolean
  onViewAll?: () => void
}

export const AwardsGallery: React.FC<AwardsGalleryProps> = ({
  awards,
  showViewAllLink = false,
  onViewAll,
}) => {
  const sorted = [...awards].sort((a, b) => a.order - b.order)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  return (
    <>
      <div
        data-stagger-group
        className="grid gap-7 md:grid-cols-2 lg:gap-9"
      >
        {sorted.map((award, idx) => {
          const isFeaturedWide = idx === 0 || idx === 3
          return (
            <article
              key={award.id}
              data-stagger-item
              className={`editorial-card group relative flex flex-col overflow-hidden rounded-[26px] border border-[#d5e1f0] bg-white ${
                isFeaturedWide ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''
              }`}
            >
              {/* Image plate — exact framing preserving people & plaques */}
              <div
                className={`relative overflow-hidden bg-[#f4f7fc] ${
                  isFeaturedWide ? 'lg:col-span-7' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget
                    setActiveIndex(idx)
                  }}
                  aria-label={`Open photo lightbox: ${award.title}`}
                  className="group/btn relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
                >
                  {award.isLowResOriginal ? (
                    /* Intentional archival frame for the 441x287 original so it stays crisp */
                    <div className="flex h-full min-h-[260px] w-full items-center justify-center bg-[#f4f7fc] p-6 sm:p-9">
                      <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white p-2 shadow-[0_14px_30px_-18px_rgba(7,26,56,0.28)]">
                        <img
                          src={award.image}
                          alt={award.alt}
                          loading="lazy"
                          className="h-auto w-full max-w-[441px] rounded-lg object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`relative w-full overflow-hidden ${
                        isFeaturedWide ? 'aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[380px]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={award.image}
                        alt={award.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                  )}

                  {/* Refined zoom pill shown on hover/focus without blocking faces */}
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#071a38]/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white opacity-95 shadow-lg backdrop-blur transition group-hover/btn:bg-[#1a56db]">
                    <Maximize2 className="h-3 w-3" />
                    <span>Inspect</span>
                  </span>
                </button>
              </div>

              {/* Editorial caption plate */}
              <div
                className={`flex flex-col justify-between p-6 sm:p-8 ${
                  isFeaturedWide ? 'lg:col-span-5 lg:p-10' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#1a56db]">
                      {String(idx + 1).padStart(2, '0')} / RECOGNITION
                    </span>
                    <span className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
                    {award.year && (
                      <span className="rounded-full bg-[#eef4ff] px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#1440a8]">
                        {award.year}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 font-display font-bold leading-tight tracking-tight text-[#071a38] ${
                      isFeaturedWide ? 'text-2xl sm:text-[1.9rem]' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {award.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                    {award.caption}
                  </p>

                  {(award.presenter || award.venue) && (
                    <dl className="mt-6 space-y-2.5 border-t border-[#e2e8f0] pt-5 text-sm">
                      {award.presenter && (
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
                            Presented By
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#071a38]">{award.presenter}</dd>
                        </div>
                      )}
                      {award.venue && (
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
                            Institution / Venue
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#071a38]">{award.venue}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget
                      setActiveIndex(idx)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#1440a8] transition hover:text-[#071a38]"
                  >
                    <span>View full photograph</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {showViewAllLink && onViewAll && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#071a38] bg-white px-7 py-3.5 text-sm font-semibold text-[#071a38] transition hover:bg-[#071a38] hover:text-white"
          >
            <span>Explore Full Awards &amp; Recognition Page</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <AwardLightbox
        awards={sorted}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
        triggerRef={lastTriggerRef}
      />
    </>
  )
}
