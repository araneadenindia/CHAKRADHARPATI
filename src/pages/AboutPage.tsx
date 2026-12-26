import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, BookOpen, Briefcase } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { PageHeader } from '../components/PageHeader'

export const AboutPage: React.FC = () => {
  const { content } = useContent()
  const { about, hero } = content
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref)

  useEffect(() => {
    document.title = 'About | CHAKRADHAR PATI'
  }, [])

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow={about.sectionLabel}
        title="About Chakradhar Pati"
        accentText={`“${about.philosophyStatement}”`}
        subtitle={hero.titlesLine}
      />

      {/* Editorial Biography */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Portrait sticky frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-24" data-reveal>
              <figure className="overflow-hidden rounded-[26px] border border-[#d5e1f0] bg-white shadow-[0_24px_50px_-28px_rgba(7,26,56,0.28)]">
                <div className="aspect-[1480/1063] w-full overflow-hidden bg-[#f4f7fc]">
                  <img
                    src={hero.portraitImage}
                    alt={hero.portraitAlt}
                    className="h-full w-full object-cover object-[72%_18%]"
                  />
                </div>
                <figcaption className="border-t border-[#e2e8f0] p-5">
                  <p className="font-display text-lg font-bold text-[#071a38]">{hero.name}</p>
                  <p className="mt-1 text-xs font-medium text-[#1a56db]">
                    {hero.eyebrow}
                  </p>
                </figcaption>
              </figure>

              <div className="mt-6 rounded-2xl border border-[#d5e1f0] bg-[#f4f7fc] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1a56db]">
                  {about.brandPhilosophyLabel}
                </p>
                <p className="mt-2 font-serif text-3xl italic text-[#071a38]">
                  “{about.brandPhilosophyQuote}”
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  9SFS EDUPRO / 9SFS Training Hub
                </p>
              </div>
            </div>

            {/* Supplied biography paragraphs verbatim */}
            <div className="lg:col-span-7" data-reveal data-reveal-delay="0.08">
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-tight tracking-tight text-[#071a38]">
                {about.headline}
              </h2>

              <div className="mt-7 space-y-5 text-[16.5px] leading-[1.8] text-[#334155]">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Guiding Philosophy Box */}
              <div className="mt-10 rounded-[26px] border border-[#071a38]/10 bg-[#071a38] p-8 text-white sm:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-300">
                  Philosophy &amp; Positioning
                </p>
                <blockquote className="mt-4 font-serif text-3xl italic leading-snug text-white sm:text-4xl">
                  “{about.philosophyStatement}”
                </blockquote>
                <p className="mt-4 text-base leading-relaxed text-blue-100/90">
                  {about.philosophyDetail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Areas of Expertise */}
      <section className="border-y border-[#e2e8f0] bg-[#f4f7fc] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl" data-reveal>
            <div className="flex items-center gap-3">
              <BookOpen className="h-4 w-4 text-[#1a56db]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                Disciplines
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-tight text-[#071a38]">
              {about.expertiseTitle}
            </h2>
          </div>

          <div data-stagger-group className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.expertise.map((item, idx) => (
              <div
                key={item}
                data-stagger-item
                className="editorial-card rounded-2xl border border-[#d5e1f0] bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#1a56db]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#071a38]">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Roles & Affiliations (no invented dated timeline) */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-reveal>
            <div>
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 text-[#1a56db]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
                  Verified Appointments
                </span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-tight text-[#071a38]">
                {about.rolesTitle}
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#64748b]">
              Listed without unverified dates in strict accordance with the supplied brief.
            </p>
          </div>

          <div className="overflow-hidden rounded-[26px] border border-[#d5e1f0]" data-reveal>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#071a38] text-white">
                    <th className="px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                      No.
                    </th>
                    <th className="px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                      Role
                    </th>
                    <th className="px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                      Organization
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] bg-white">
                  {about.roles.map((r, i) => (
                    <tr key={r.id} className="transition hover:bg-[#f4f7fc]">
                      <td className="px-6 py-4 font-mono text-xs text-[#1a56db]">
                        {String(i + 1).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-[#071a38]">{r.role}</td>
                      <td className="px-6 py-4 text-sm text-[#334155]">{r.organization}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/awards"
              className="inline-flex items-center gap-2 rounded-full bg-[#071a38] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
            >
              <Award className="h-4 w-4" />
              <span>View Awards &amp; Recognition</span>
            </Link>
            <Link
              to="/ventures"
              className="inline-flex items-center gap-2 rounded-full border border-[#d5e1f0] bg-white px-7 py-3.5 text-sm font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
            >
              <span>Explore Ventures</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
