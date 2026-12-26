import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { PageHeader } from '../components/PageHeader'
import { AwardsGallery } from '../components/AwardsGallery'

export const AwardsPage: React.FC = () => {
  const { content } = useContent()
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref, [content.awards.length])

  useEffect(() => {
    document.title = 'Awards & Recognition | CHAKRADHAR PATI'
  }, [])

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Awards & Recognition"
        title="Honours, Speaking & Institutional Recognition"
        subtitle="A curated archive of verified keynote speaking and award presentations. Original supplied photographs and exact captions are preserved without invented dates or details."
      />

      <section className="bg-[#f4f7fc] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <AwardsGallery awards={content.awards} />

          <div
            data-reveal
            className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[26px] border border-[#d5e1f0] bg-white p-8 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-[#071a38]">
                Invite Chakradhar Pati as a Keynote Speaker or Resource Person
              </h2>
              <p className="mt-1.5 text-sm text-[#475569]">
                For institutional workshops, corporate training sessions, or keynote invitations, connect directly via the Contact page.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#071a38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
            >
              <span>Connect Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
