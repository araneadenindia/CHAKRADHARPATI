import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Instagram, SlidersHorizontal } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { PageHeader } from '../components/PageHeader'
import { LogoFrame } from '../components/LogoFrame'

export const VenturesPage: React.FC = () => {
  const { content, openCms } = useContent()
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref)

  useEffect(() => {
    document.title = 'Ventures | CHAKRADHAR PATI'
  }, [])

  const ventures = content.ventures.filter((v) => v.visibility)

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Ventures & Brands"
        title="Entrepreneurial & Educational Ecosystem"
        subtitle="Each venture keeps its own supplied brand identity within a unified editorial system. Unconfirmed details remain clearly marked as placeholders or drafts."
      />

      <section className="bg-[#f4f7fc] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div data-stagger-group className="grid gap-8 md:grid-cols-2">
            {ventures.map((venture) => (
              <article
                key={venture.id}
                data-stagger-item
                className={`editorial-card flex flex-col justify-between rounded-[28px] border p-8 sm:p-10 ${
                  venture.status === 'draft'
                    ? 'border-dashed border-[#94a3b8] bg-[#f8fafd]'
                    : 'border-[#d5e1f0] bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <LogoFrame
                      src={venture.logo}
                      alt={venture.logoAlt ?? `${venture.name} logo`}
                      variant={venture.logoBg}
                      size="lg"
                    />
                    {venture.badge && (
                      <span
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${
                          venture.status === 'draft'
                            ? 'bg-slate-200 text-slate-700'
                            : venture.status === 'placeholder'
                              ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                              : 'bg-[#eef4ff] text-[#1440a8]'
                        }`}
                      >
                        {venture.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-7 font-display text-2xl font-bold tracking-tight text-[#071a38] sm:text-3xl">
                    {venture.name}
                  </h2>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1a56db]">
                    {venture.role}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#475569]">
                    {venture.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-6">
                  <Link
                    to={venture.route}
                    className="inline-flex items-center gap-2 rounded-full bg-[#071a38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
                  >
                    <span>{venture.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {venture.externalUrl && (
                    <a
                      href={venture.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#d5e1f0] bg-white px-5 py-3 text-sm font-medium text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
                    >
                      <Instagram className="h-4 w-4 text-[#1a56db]" />
                      <span>{venture.externalLabel ?? 'Instagram'}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#d5e1f0] bg-white p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#475569]">
              Need to update venture details, add Chakri Talks reels, or populate Checkmate Ops?
            </p>
            <button
              type="button"
              onClick={() => openCms('ventures')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#d5e1f0] bg-[#f4f7fc] px-5 py-2.5 text-xs font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#1a56db]" />
              <span>Edit in Local CMS</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
