import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, GraduationCap } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { LogoFrame } from '../components/LogoFrame'

export const SchoolPage: React.FC = () => {
  const { content } = useContent()
  const { school } = content
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref)

  useEffect(() => {
    document.title = 'Harshateja English Medium School | CHAKRADHAR PATI'
  }, [])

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

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5 lg:justify-start" data-reveal>
              <div className="rounded-[32px] border border-[#d5e1f0] bg-[#f4f7fc] p-6 shadow-[0_28px_56px_-30px_rgba(7,26,56,0.28)] sm:p-8">
                <LogoFrame
                  src={school.logo}
                  alt="Official Harshateja School logo stating Established in 2019"
                  variant="framed"
                  size="lg"
                  className="h-64 w-64 sm:h-72 sm:w-72"
                />
              </div>
            </div>

            <div className="lg:col-span-7" data-reveal data-reveal-delay="0.08">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-4 py-1.5">
                <GraduationCap className="h-4 w-4 text-[#1440a8]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#1440a8]">
                  {school.establishedText}
                </span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold leading-[1.06] tracking-tight text-[#071a38]">
                {school.name}
              </h1>

              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1a56db]">
                Chakradhar Pati — {school.role}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[#334155] sm:text-lg">
                {school.summary}
              </p>

              <div className="mt-8 rounded-2xl border border-[#d5e1f0] bg-[#f4f7fc] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748b]">
                  Verified Scope Notice
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Only the confirmed role (Managing Director), official school logo, and founding year stated in the logo (2019) are published here. School website, address, curriculum, achievements, and dedicated contact channels are not invented and will only be added once officially supplied.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {school.websiteUrl && (
                  <a
                    href={school.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#071a38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
                  >
                    <span>Official Website</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071a38] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
                >
                  <span>General Enquiry via Contact Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
