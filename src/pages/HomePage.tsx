import React, { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight, ArrowUpRight, Instagram, Mail, Phone, Sparkles } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { usePrefersReducedMotion, useScrollReveals } from '../hooks/useMotion'
import { AwardsGallery } from '../components/AwardsGallery'
import { LogoFrame } from '../components/LogoFrame'

export const HomePage: React.FC = () => {
  const { content } = useContent()
  const { hero, about, awards, ventures, nineSfs, contact } = content
  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const navigate = useNavigate()

  useScrollReveals(pageRef, [awards.length, ventures.length])

  useEffect(() => {
    document.title = 'CHAKRADHAR PATI | Corporate Trainer, National Trainer, Entrepreneur & Educationalist'
  }, [])

  useEffect(() => {
    if (reduced || !heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          delay: 0.08,
        },
      )
      gsap.fromTo(
        '.hero-portrait-frame',
        { opacity: 0, scale: 0.96, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          delay: 0.14,
        },
      )
    }, heroRef)
    return () => ctx.revert()
  }, [reduced])

  const visibleVentures = ventures.filter((v) => v.visibility)

  return (
    <div ref={pageRef}>
      {/* ============================================
          1. HERO — Editorial Asymmetric Composition
          Portrait 01 stays 100% unobstructed on right
         ============================================ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#e2e8f0] bg-white"
      >
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[540px] w-[540px] rounded-full bg-gradient-to-bl from-[#dbeafe]/75 via-[#eff6ff]/40 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-56 w-80 bg-gradient-to-tr from-[#eef4ff] to-transparent opacity-70 blur-2xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-20">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-[#d5e1f0] bg-[#f4f7fc] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1a56db]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0c2650]">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-[clamp(2.8rem,6.4vw,5.15rem)] font-extrabold leading-[0.96] tracking-[-0.025em] text-[#071a38]">
              {hero.name.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="block text-[#1440a8]">
                {hero.name.split(' ').slice(-1).join(' ')}
              </span>
            </h1>

            <p className="hero-stagger mt-5 text-[15px] font-semibold tracking-[0.01em] text-[#1e3a5f] sm:text-base">
              {hero.titlesLine}
            </p>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-[17px]">
              {hero.intro}
            </p>

            {/* Guiding philosophy quote */}
            <blockquote className="hero-stagger mt-7 border-l-2 border-[#1a56db] pl-5">
              <p className="font-serif text-[clamp(1.45rem,2.6vw,1.9rem)] italic leading-snug text-[#071a38]">
                “{hero.philosophy}”
              </p>
              <footer className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748b]">
                Guiding Philosophy
              </footer>
            </blockquote>

            {/* Functional CTAs */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#071a38] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(7,26,56,0.55)] transition hover:bg-[#1a56db]"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#071a38]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:bg-[#f4f7fc] hover:text-[#1440a8]"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Unobstructed Portrait Plate (Asset 01) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="hero-portrait-frame relative mx-auto max-w-[600px] lg:mr-0">
              {/* Architectural deep navy offset backing plate */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 top-5 left-5 hidden rounded-[28px] bg-gradient-to-br from-[#071a38] via-[#0c2650] to-[#1a56db] sm:block"
              />

              <figure className="relative overflow-hidden rounded-[26px] border border-[#d5e1f0] bg-white shadow-[0_32px_64px_-28px_rgba(7,26,56,0.34)]">
                {/* Clean photo area — ZERO overlays over face */}
                <div className="aspect-[1480/1063] w-full overflow-hidden bg-[#f4f7fc]">
                  <img
                    src={hero.portraitImage}
                    alt={hero.portraitAlt}
                    className="h-full w-full object-cover object-[72%_18%]"
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] bg-white px-5 py-3.5 text-xs">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a56db]">
                    Keynote Portrait
                  </span>
                  <span className="font-medium text-[#475569]">
                    Chakradhar Pati • Speaking Engagement
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          2. NAVY CONTRAST BAND — Leadership Affiliations
         ============================================ */}
      <section className="dark-surface relative overflow-hidden bg-[#071a38] text-white">
        <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md" data-reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-300">
                Leadership &amp; Community Service
              </p>
              <p className="mt-2.5 font-serif text-2xl italic leading-snug text-white sm:text-3xl">
                “{about.brandPhilosophyQuote}”
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-blue-200/80">
                {about.brandPhilosophyLabel} — {nineSfs.brandName}
              </p>
            </div>

            <div
              data-stagger-group
              className="grid flex-1 gap-3 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-3"
            >
              {about.roles.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  data-stagger-item
                  className="rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition hover:border-blue-300/40 hover:bg-white/[0.08]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-300">
                    {item.role}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-white">
                    {item.organization}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          3. ABOUT TEASER — Editorial Story & Expertise
         ============================================ */}
      <section id="about-preview" className="relative bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5" data-reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#1a56db]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                  {about.sectionLabel}
                </span>
              </div>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-[#071a38]">
                {about.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                {about.paragraphs[0]}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {about.paragraphs[1]}
              </p>

              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1440a8] transition hover:text-[#071a38]"
              >
                <span>Read full biography &amp; all affiliations</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7" data-reveal data-reveal-delay="0.1">
              <div className="rounded-[28px] border border-[#d5e1f0] bg-[#f4f7fc] p-6 sm:p-9">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#1a56db]">
                  {about.expertiseTitle}
                </h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {about.expertise.map((area, idx) => (
                    <div
                      key={area}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#e2e8f0] bg-white p-4 transition hover:border-[#2563eb]/40"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#1a56db]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm font-semibold leading-snug text-[#071a38]">{area}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl border border-[#cbd5e1] bg-white p-5 sm:p-6">
                  <p className="font-serif text-xl italic leading-snug text-[#071a38] sm:text-2xl">
                    “{about.philosophyStatement}”
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {about.philosophyDetail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          4. SIGNATURE AWARDS & RECOGNITION
         ============================================ */}
      <section
        id="awards"
        className="relative border-y border-[#e2e8f0] bg-[#f4f7fc]/85 py-20 lg:py-26"
      >
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between" data-reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#1a56db]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                  Signature Gallery
                </span>
              </div>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.06] tracking-tight text-[#071a38]">
                Awards &amp; Recognition
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#475569]">
                Verified keynote speaking engagements and leadership honours preserved with their original photographs and exact captions. Select any frame to inspect in detail.
              </p>
            </div>
          </div>

          <AwardsGallery
            awards={awards}
            showViewAllLink
            onViewAll={() => navigate('/awards')}
          />
        </div>
      </section>

      {/* ============================================
          5. VENTURES ECOSYSTEM
         ============================================ */}
      <section id="ventures" className="relative bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#1a56db]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                  Brands &amp; Initiatives
                </span>
              </div>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#071a38]">
                Ventures &amp; Educational Leadership
              </h2>
            </div>
            <Link
              to="/ventures"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1440a8] transition hover:text-[#071a38]"
            >
              <span>View all ventures</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div data-stagger-group className="grid gap-6 md:grid-cols-2">
            {visibleVentures.map((venture) => (
              <article
                key={venture.id}
                data-stagger-item
                className={`editorial-card flex flex-col justify-between rounded-[26px] border p-7 sm:p-8 ${
                  venture.status === 'draft'
                    ? 'border-dashed border-[#b8c9e0] bg-[#f8fafd]'
                    : 'border-[#d5e1f0] bg-white'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <LogoFrame
                      src={venture.logo}
                      alt={venture.logoAlt ?? `${venture.name} logo`}
                      variant={venture.logoBg}
                      size="md"
                    />
                    {venture.badge && (
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${
                          venture.status === 'draft'
                            ? 'bg-slate-200/80 text-slate-700'
                            : venture.status === 'placeholder'
                              ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                              : 'bg-[#eef4ff] text-[#1440a8]'
                        }`}
                      >
                        {venture.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#071a38]">
                    {venture.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1a56db]">
                    {venture.role}
                  </p>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-[#475569]">
                    {venture.summary}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-5">
                  <Link
                    to={venture.route}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#071a38] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1a56db]"
                  >
                    <span>{venture.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {venture.externalUrl && (
                    <a
                      href={venture.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d5e1f0] bg-white px-4 py-2.5 text-xs font-medium text-[#071a38] transition hover:border-[#2563eb] hover:text-[#1440a8]"
                    >
                      <Instagram className="h-3.5 w-3.5 text-[#1a56db]" />
                      <span>{venture.externalLabel ?? 'Instagram'}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          6. 9SFS EDUPRO SPOTLIGHT
         ============================================ */}
      <section className="dark-surface relative overflow-hidden bg-[#041024] py-20 text-white lg:py-24">
        <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#1a56db]/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-500/15 px-4 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-200">
                  Flagship Initiative • {nineSfs.alternateName}
                </span>
              </div>

              <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-white">
                {nineSfs.platformBanner}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-100/90 sm:text-lg">
                {nineSfs.positioning}. Explore all 11 communication categories, 99 faithfully transcribed domains, and the interactive 9SFS 9-Step Method.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-blue-200">
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                  99 Domains
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                  11 Categories
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                  9-Step Method
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                  “{nineSfs.philosophy}”
                </span>
              </div>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link
                  to="/ventures/9sfs"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#071a38] transition hover:bg-blue-100"
                >
                  <span>Explore 9SFS EDUPRO</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={nineSfs.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-300 hover:bg-blue-600/30"
                >
                  <Instagram className="h-4 w-4 text-blue-300" />
                  <span>{nineSfs.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-5" data-reveal data-reveal-delay="0.12">
              <div className="relative rounded-[32px] border border-white/15 bg-white/[0.04] p-8 text-center backdrop-blur-sm sm:p-10">
                <LogoFrame
                  src={nineSfs.logo}
                  alt="Official 9SFS EDUPRO logo"
                  variant="dark"
                  size="lg"
                  className="mx-auto"
                />
                <p className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
                  {nineSfs.brandName}
                </p>
                <p className="mt-1 font-serif text-xl italic text-blue-300">
                  “{nineSfs.philosophy}”
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {nineSfs.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          7. DIRECT INVITATION / CONTACT CTA
         ============================================ */}
      <section className="relative bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div
            data-reveal
            className="flex flex-col items-start justify-between gap-8 rounded-[32px] border border-[#d5e1f0] bg-[#f4f7fc] p-8 sm:p-12 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                Connect • Collaborate • Invite
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-tight tracking-tight text-[#071a38]">
                Connect or Invite Chakradhar Pati for a Training Session
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Reach out directly using the verified phone numbers, email address, or enquiry form.
              </p>
              <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium text-[#071a38]">
                <a
                  href={`tel:${contact.primaryPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#1a56db]"
                >
                  <Phone className="h-4 w-4 text-[#1a56db]" />
                  <span>{contact.primaryPhone}</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#1a56db]"
                >
                  <Mail className="h-4 w-4 text-[#1a56db]" />
                  <span>{contact.email}</span>
                </a>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#071a38] px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(7,26,56,0.45)] transition hover:bg-[#1a56db]"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
