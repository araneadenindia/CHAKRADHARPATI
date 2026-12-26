import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Film, Instagram, SlidersHorizontal } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { LogoFrame } from '../components/LogoFrame'

export const ChakriTalksPage: React.FC = () => {
  const { content, openCms } = useContent()
  const { chakriTalks } = content
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref)

  useEffect(() => {
    document.title = 'Chakri Talks | CHAKRADHAR PATI'
  }, [])

  const publishedMedia = chakriTalks.mediaItems.filter((m) => m.published && m.url)

  return (
    <div ref={ref}>
      <section className="border-b border-[#e2e8f0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            to="/ventures"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#1a56db] transition hover:text-[#071a38]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Ventures</span>
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-4 lg:justify-start">
              <div className="rounded-[32px] border border-[#e2e8f0] bg-white p-8 shadow-[0_24px_50px_-28px_rgba(7,26,56,0.2)]">
                <LogoFrame
                  src={chakriTalks.logo}
                  alt="Official Chakri Talks logo"
                  variant="white"
                  size="lg"
                  className="h-44 w-44 sm:h-52 sm:w-52 border-0 shadow-none"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-amber-800 ring-1 ring-amber-200">
                More details coming soon
              </span>

              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.9rem)] font-extrabold leading-tight tracking-tight text-[#071a38]">
                {chakriTalks.brandName}
              </h1>

              <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
                {chakriTalks.descriptionPlaceholder
                  ? chakriTalks.descriptionPlaceholder
                  : 'An associated brand/venture featured with its supplied official logo and Instagram channel. The official mission, content pillars, and Chakradhar Pati’s exact role/title have not yet been supplied and are kept editable below.'}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={chakriTalks.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071a38] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Visit {chakriTalks.instagramHandle} on Instagram</span>
                </a>

                <button
                  type="button"
                  onClick={() => openCms('chakri-talks')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d5e1f0] bg-white px-6 py-3.5 text-sm font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#1a56db]" />
                  <span>Edit Details &amp; Media in CMS</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editable placeholders for unconfirmed fields */}
      <section className="bg-[#f4f7fc] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3" data-stagger-group>
            <div
              data-stagger-item
              className="rounded-[24px] border border-dashed border-[#b8c9e0] bg-white p-7"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a56db]">
                Role / Title (Editable)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {chakriTalks.rolePlaceholder || 'More details coming soon — role/title pending confirmation.'}
              </p>
            </div>
            <div
              data-stagger-item
              className="rounded-[24px] border border-dashed border-[#b8c9e0] bg-white p-7"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a56db]">
                Mission Statement (Editable)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {chakriTalks.missionPlaceholder || 'More details coming soon — official mission to be supplied.'}
              </p>
            </div>
            <div
              data-stagger-item
              className="rounded-[24px] border border-dashed border-[#b8c9e0] bg-white p-7"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a56db]">
                Content Pillars (Editable)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {chakriTalks.contentPillarsPlaceholder || 'More details coming soon — content categories to be supplied.'}
              </p>
            </div>
          </div>

          {/* Approved Reels / Videos section (no automatic Instagram scraping) */}
          <div className="mt-12 rounded-[28px] border border-[#d5e1f0] bg-white p-8 sm:p-10" data-reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Film className="h-5 w-5 text-[#1a56db]" />
                <h2 className="font-display text-2xl font-bold text-[#071a38]">
                  Approved Reels &amp; Videos
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openCms('chakri-talks')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d5e1f0] bg-[#f4f7fc] px-4 py-2 text-xs font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#1a56db]" />
                <span>Add Approved Link</span>
              </button>
            </div>

            {publishedMedia.length === 0 ? (
              <div className="mt-7 rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8fafd] p-10 text-center">
                <p className="font-display text-lg font-bold text-[#071a38]">
                  No approved reels or videos added yet
                </p>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#64748b]">
                  This portfolio intentionally does not scrape Instagram automatically. Use the direct link to{' '}
                  <a
                    href={chakriTalks.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1440a8] underline"
                  >
                    {chakriTalks.instagramHandle}
                  </a>{' '}
                  or add client-approved reel/video entries via the Local CMS.
                </p>
              </div>
            ) : (
              <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {publishedMedia.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-card rounded-2xl border border-[#d5e1f0] bg-[#f4f7fc] p-5"
                  >
                    <p className="font-display text-base font-bold text-[#071a38]">{item.title}</p>
                    {item.notes && <p className="mt-1.5 text-xs text-[#475569]">{item.notes}</p>}
                    <p className="mt-3 font-mono text-[11px] font-medium text-[#1a56db]">
                      Open approved link ↗
                    </p>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
