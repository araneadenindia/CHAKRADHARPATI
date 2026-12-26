import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Instagram,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { LogoFrame } from '../components/LogoFrame'
import { InfographicModal } from '../components/InfographicModal'

export const NineSfsPage: React.FC = () => {
  const { content } = useContent()
  const { nineSfs } = content
  const ref = useRef<HTMLDivElement>(null)
  const infoBtnRef = useRef<HTMLButtonElement>(null)
  useScrollReveals(ref)

  const [selectedCatId, setSelectedCatId] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [infographicOpen, setInfographicOpen] = useState(false)

  useEffect(() => {
    document.title = '9SFS EDUPRO — 99 Domains & 9-Step Method | CHAKRADHAR PATI'
  }, [])

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return nineSfs.categories
      .filter((cat) => selectedCatId === 'all' || cat.id === selectedCatId)
      .map((cat) => {
        if (!q) return cat
        const matchesCat =
          cat.title.toLowerCase().includes(q) || cat.audience.toLowerCase().includes(q)
        const matchingItems = cat.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) || item.number.toLowerCase().includes(q),
        )
        if (matchesCat) return cat
        return { ...cat, items: matchingItems }
      })
      .filter((cat) => cat.items.length > 0)
  }, [nineSfs.categories, selectedCatId, searchQuery])

  const totalMatchingDomains = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories],
  )

  const activeStep = nineSfs.steps[activeStepIdx] ?? nineSfs.steps[0]

  return (
    <div ref={ref}>
      {/* Flagship 9SFS Header */}
      <section className="dark-surface relative overflow-hidden bg-[#041024] text-white">
        <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[440px] w-[440px] rounded-full bg-[#1a56db]/35 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
          <Link
            to="/ventures"
            className="inline-flex items-center gap-2 text-xs font-medium text-blue-200 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Ventures</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-500/15 px-4 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-200">
                  {nineSfs.alternateName} • {nineSfs.role}
                </span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight text-white">
                {nineSfs.brandName}
              </h1>
              <p className="mt-2 font-serif text-2xl italic text-blue-300 sm:text-3xl">
                “{nineSfs.philosophy}”
              </p>

              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-white">
                {nineSfs.positioning}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-blue-200">
                {nineSfs.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                <strong className="text-white">{nineSfs.platformBanner}</strong>{' '}
                {nineSfs.missionLine}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={nineSfs.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#071a38] transition hover:bg-blue-100"
                >
                  <Instagram className="h-4 w-4 text-[#1a56db]" />
                  <span>Follow {nineSfs.instagramHandle} on Instagram</span>
                </a>

                <button
                  ref={infoBtnRef}
                  type="button"
                  onClick={() => setInfographicOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-300 hover:bg-blue-600/30"
                >
                  <Eye className="h-4 w-4 text-blue-300" />
                  <span>View Original Infographic</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-4">
              <div className="rounded-[32px] border border-white/15 bg-white/[0.04] p-8 text-center">
                <LogoFrame
                  src={nineSfs.logo}
                  alt="Official 9SFS EDUPRO logo"
                  variant="dark"
                  size="lg"
                  className="mx-auto"
                />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-200">
                  99 Domains • 11 Categories • 9 Steps
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          INTERACTIVE 9-STEP METHOD
         ============================================ */}
      <section className="border-b border-[#e2e8f0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                One Powerful Framework • Every Domain
              </span>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3rem)] font-bold tracking-tight text-[#071a38]">
                The 9SFS 9-Step Method
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx(
                    (prev) => (prev - 1 + nineSfs.steps.length) % nineSfs.steps.length,
                  )
                }
                aria-label="Previous step"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d5e1f0] bg-white text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveStepIdx((prev) => (prev + 1) % nineSfs.steps.length)}
                aria-label="Next step"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d5e1f0] bg-white text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Stepper Pills */}
          <div
            role="tablist"
            aria-label="9SFS 9-Step Method sequence"
            className="mt-9 grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9"
          >
            {nineSfs.steps.map((s, idx) => {
              const active = idx === activeStepIdx
              return (
                <button
                  key={s.step}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`flex cursor-pointer flex-col items-center rounded-2xl border px-2 py-4 text-center transition ${
                    active
                      ? 'border-transparent bg-[#071a38] text-white shadow-[0_14px_28px_-14px_rgba(7,26,56,0.5)]'
                      : 'border-[#d5e1f0] bg-[#f4f7fc] text-[#071a38] hover:border-[#2563eb]/50 hover:bg-white'
                  }`}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold text-white"
                    style={{ backgroundColor: s.accent }}
                  >
                    {s.step}
                  </span>
                  <span className="mt-2.5 text-xs font-bold">{s.name}</span>
                </button>
              )
            })}
          </div>

          {/* Active Step Spotlight Panel */}
          {activeStep && (
            <div
              role="tabpanel"
              className="mt-6 flex flex-col justify-between gap-6 rounded-[26px] border border-[#d5e1f0] bg-[#f4f7fc] p-7 sm:flex-row sm:items-center sm:p-10"
            >
              <div className="flex items-start gap-5">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-extrabold text-white shadow-md"
                  style={{ backgroundColor: activeStep.accent }}
                >
                  {activeStep.step}
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748b]">
                    Step {activeStep.step} of {String(nineSfs.steps.length).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold text-[#071a38]">
                    {activeStep.name}
                  </h3>
                  <p className="mt-2 text-lg text-[#334155]">{activeStep.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 self-start sm:self-center">
                {nineSfs.steps.map((s, i) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Go to step ${s.step}: ${s.name}`}
                    onClick={() => setActiveStepIdx(i)}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      i === activeStepIdx ? 'w-7 bg-[#1a56db]' : 'w-2 bg-[#cbd5e1] hover:bg-[#94a3b8]'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================
          INTERACTIVE 11-CATEGORY / 99-DOMAIN EXPLORER
         ============================================ */}
      <section id="domains" className="bg-[#f4f7fc] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between" data-reveal>
            <div>
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#1a56db]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                  Interactive Curriculum Index
                </span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3rem)] font-bold tracking-tight text-[#071a38]">
                11 Categories • 99 Communication Domains
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
                Faithfully transcribed from the supplied 9SFS EDUPRO overview infographic. Filter by category or search any domain below.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search 99 communication domains"
                placeholder="Search e.g. Interview, AI, Nurse..."
                className="w-full rounded-full border border-[#cbd5e1] bg-white py-3 pl-11 pr-10 text-sm text-[#071a38] shadow-xs transition focus:border-[#1a56db] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear domain search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#64748b] hover:bg-[#f4f7fc] hover:text-[#071a38]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div
            role="tablist"
            aria-label="Filter domains by category"
            className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCatId === 'all'}
              onClick={() => setSelectedCatId('all')}
              className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                selectedCatId === 'all'
                  ? 'border-[#071a38] bg-[#071a38] text-white'
                  : 'border-[#d5e1f0] bg-white text-[#334155] hover:border-[#1a56db] hover:text-[#1440a8]'
              }`}
            >
              All 11 Categories (99)
            </button>
            {nineSfs.categories.map((cat) => {
              const active = selectedCatId === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCatId(cat.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-transparent text-white shadow-sm'
                      : 'border-[#d5e1f0] bg-white text-[#334155] hover:border-[#1a56db] hover:text-[#071a38]'
                  }`}
                  style={active ? { backgroundColor: cat.accent } : undefined}
                >
                  <span className="font-mono text-[10px] opacity-80">{cat.code}</span>
                  <span>{cat.title}</span>
                </button>
              )
            })}
          </div>

          <p className="mt-4 font-mono text-xs text-[#64748b]">
            Showing <strong className="text-[#071a38]">{totalMatchingDomains}</strong> domain
            {totalMatchingDomains === 1 ? '' : 's'} across{' '}
            <strong className="text-[#071a38]">{filteredCategories.length}</strong> categor
            {filteredCategories.length === 1 ? 'y' : 'ies'}
          </p>

          {/* Category Cards Grid */}
          {filteredCategories.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-[#cbd5e1] bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#071a38]">
                No domains matched “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCatId('all')
                }}
                className="mt-4 cursor-pointer rounded-full bg-[#071a38] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCategories.map((cat) => (
                <article
                  key={cat.id}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-[#d5e1f0] bg-white shadow-[0_12px_30px_-22px_rgba(7,26,56,0.25)]"
                >
                  <div className="px-6 py-5 text-white" style={{ backgroundColor: cat.accent }}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tracking-wider opacity-90">
                        CATEGORY {cat.code}
                      </span>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px]">
                        {cat.items.length} items
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] font-medium text-white/90">{cat.audience}</p>
                  </div>

                  <ul className="divide-y divide-[#eef2f7] p-4 sm:p-5" style={{ backgroundColor: cat.softBg }}>
                    {cat.items.map((item) => (
                      <li
                        key={item.number}
                        className="flex items-start gap-3 py-2 text-[13.5px] leading-snug text-[#1e293b]"
                      >
                        <span
                          className="mt-0.5 shrink-0 font-mono text-xs font-semibold"
                          style={{ color: cat.accent }}
                        >
                          {item.number}.
                        </span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {/* Reference infographic note */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#d5e1f0] bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-[#071a38]">Source Infographic Reference</p>
              <p className="mt-0.5 text-xs text-[#64748b]">
                Inspect the original supplied 9SFS EDUPRO poster (Asset 09) anytime to verify categories, wording, and visual hierarchy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInfographicOpen(true)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#071a38] bg-white px-5 py-2.5 text-xs font-semibold text-[#071a38] transition hover:bg-[#071a38] hover:text-white"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Open Original Infographic</span>
            </button>
          </div>
        </div>
      </section>

      {/* ============================================
          LISTED OFFERINGS (No unverified claims)
         ============================================ */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl" data-reveal>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
              Supplied Brand Offerings
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold tracking-tight text-[#071a38]">
              Platform Pillars &amp; Opportunities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Listed directly from the supplied 9SFS EDUPRO overview. No pricing, external accreditation, or guaranteed outcomes are implied.
            </p>
          </div>

          <div data-stagger-group className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nineSfs.offerings.map((off, idx) => (
              <div
                key={off.id}
                data-stagger-item
                className="editorial-card rounded-2xl border border-[#d5e1f0] bg-[#f4f7fc] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#1a56db]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#071a38]">
                  {off.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{off.description}</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#071a38] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-serif text-2xl italic text-blue-200 sm:text-3xl">
                {nineSfs.closingLine}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Connect with {nineSfs.brandName} on Instagram or reach out via the Contact page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={nineSfs.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#071a38] transition hover:bg-blue-100"
              >
                <Instagram className="h-4 w-4 text-[#1a56db]" />
                <span>{nineSfs.instagramHandle}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600/30"
              >
                <span>Enquire</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <InfographicModal
        open={infographicOpen}
        imageSrc={nineSfs.infographicImage}
        onClose={() => setInfographicOpen(false)}
        triggerRef={infoBtnRef}
      />
    </div>
  )
}
