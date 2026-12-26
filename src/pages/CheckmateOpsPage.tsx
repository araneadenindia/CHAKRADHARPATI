import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, FileEdit, Lock, SlidersHorizontal } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { LogoFrame } from '../components/LogoFrame'

export const CheckmateOpsPage: React.FC = () => {
  const { content, openCms } = useContent()
  const { checkmateOps } = content

  useEffect(() => {
    document.title = 'Checkmate Ops (Draft Shell) | CHAKRADHAR PATI'
  }, [])

  const fields = [
    { label: 'Logo', value: checkmateOps.logoUrl },
    { label: 'Founder / Leadership Role', value: checkmateOps.role },
    { label: 'Founding Date', value: checkmateOps.foundingDate },
    { label: 'Official Description', value: checkmateOps.description },
    { label: 'Services / Offerings', value: checkmateOps.services },
    { label: 'Media & Design Assets', value: checkmateOps.mediaNotes },
    { label: 'Website URL', value: checkmateOps.websiteUrl },
    { label: 'Social URL', value: checkmateOps.socialUrl },
  ]

  return (
    <div className="bg-[#f4f7fc] py-16 lg:py-22">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <Link
          to="/ventures"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#1a56db] transition hover:text-[#071a38]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Ventures</span>
        </Link>

        <div className="mt-8 rounded-[32px] border border-dashed border-[#94a3b8] bg-white p-8 shadow-sm sm:p-12">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-5">
              <LogoFrame
                src={checkmateOps.logoUrl || undefined}
                alt={`${checkmateOps.brandName} logo`}
                variant="white"
                size="md"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-700 ring-1 ring-slate-200">
                  {checkmateOps.isPublished ? (
                    <>
                      <FileEdit className="h-3 w-3 text-[#1a56db]" />
                      Published (Local Edit)
                    </>
                  ) : (
                    <>
                      <Lock className="h-3 w-3" />
                      Draft / Unpublished
                    </>
                  )}
                </span>
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#071a38] sm:text-4xl">
                  {checkmateOps.brandName}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openCms('checkmate-ops')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#071a38] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1a56db]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Edit Draft Fields</span>
            </button>
          </div>

          <div className="mt-7 rounded-2xl border border-[#e2e8f0] bg-[#f8fafd] p-5 text-sm leading-relaxed text-[#475569]">
            <strong className="text-[#071a38]">Details to be provided:</strong> Verified details,
            logo, founding date, role, services, media, and links for Checkmate Ops were not
            supplied in the project brief. No public facts have been fabricated. Populate these
            fields in the Local CMS or connect a production CMS before publishing this page.
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.label}
                className="rounded-2xl border border-dashed border-[#cbd5e1] bg-white p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748b]">
                  {field.label}
                </p>
                <p className="mt-2 text-sm text-[#334155]">
                  {field.value ? field.value : <span className="italic text-[#94a3b8]">Details to be provided</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
