import React, { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'

const SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'Bio & Roles' },
  { id: 'awards', label: 'Awards' },
  { id: 'ventures', label: 'Ventures' },
  { id: '9sfs', label: '9SFS EDUPRO' },
  { id: 'chakri-talks', label: 'Chakri Talks' },
  { id: 'checkmate-ops', label: 'Checkmate Ops' },
  { id: 'contact', label: 'Contact & Social' },
]

export const CmsDrawer: React.FC = () => {
  const {
    content,
    isCmsOpen,
    cmsApiConfigured,
    closeCms,
    activeCmsSection,
    setActiveCmsSection,
    updateContent,
    resetContent,
    exportJson,
    importJson,
  } = useContent()

  const closeRef = useRef<HTMLButtonElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const [importFeedback, setImportFeedback] = useState<string>('')
  const [newMediaTitle, setNewMediaTitle] = useState('')
  const [newMediaUrl, setNewMediaUrl] = useState('')
  const [newMediaNotes, setNewMediaNotes] = useState('')

  useEffect(() => {
    if (!isCmsOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCms()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isCmsOpen, closeCms])

  if (!isCmsOpen) return null

  const moveAward = (index: number, direction: -1 | 1) => {
    updateContent((prev) => {
      const sorted = [...prev.awards].sort((a, b) => a.order - b.order)
      const target = index + direction
      if (target < 0 || target >= sorted.length) return prev
      const temp = sorted[index]
      sorted[index] = sorted[target]
      sorted[target] = temp
      return {
        ...prev,
        awards: sorted.map((a, i) => ({ ...a, order: i + 1 })),
      }
    })
  }

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const res = importJson(String(reader.result ?? ''))
      setImportFeedback(res.ok ? 'Imported JSON successfully.' : res.error ?? 'Import failed.')
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const labelClass = 'block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#475569]'
  const inputClass =
    'mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#071a38] focus:border-[#1a56db] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/25'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Local Content Management System"
      className="fixed inset-0 z-[140] flex justify-end bg-[#041024]/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCms()
      }}
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e2e8f0] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1a56db]">
              Admin-Ready Data Layer
            </p>
            <h2 className="font-display text-xl font-bold text-[#071a38]">
              Portfolio Content Manager
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCms}
            aria-label="Close content manager"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d5e1f0] bg-[#f4f7fc] text-[#071a38] transition hover:bg-[#071a38] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Honest Persistence Banner */}
        <div className="flex items-start gap-2.5 border-b border-amber-200 bg-amber-50 px-6 py-3 text-xs leading-relaxed text-amber-950">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            {cmsApiConfigured ? (
              <>Cloud CMS endpoint configured via environment variables.</>
            ) : (
              <>
                <strong>Local-only mode:</strong> Edits save to this browser&apos;s{' '}
                <code className="rounded bg-amber-100 px-1 font-mono">localStorage</code> and are{' '}
                <strong>not cloud-synced</strong>. Use Export JSON to save a versioned content file
                for production deployment.
              </>
            )}
          </p>
        </div>

        {/* Section Tabs */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[#e2e8f0] bg-[#f4f7fc] px-6 py-2.5">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveCmsSection(s.id)}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeCmsSection === s.id
                  ? 'bg-[#071a38] text-white'
                  : 'bg-white text-[#475569] hover:text-[#071a38]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeCmsSection === 'hero' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Display Name</label>
                <input
                  className={inputClass}
                  value={content.hero.name}
                  onChange={(e) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, name: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Roles Subtitle Line</label>
                <input
                  className={inputClass}
                  value={content.hero.titlesLine}
                  onChange={(e) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, titlesLine: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Intro Summary</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={content.hero.intro}
                  onChange={(e) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, intro: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Guiding Philosophy Quote</label>
                <input
                  className={inputClass}
                  value={content.hero.philosophy}
                  onChange={(e) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, philosophy: e.target.value } }))
                  }
                />
              </div>
            </div>
          )}

          {activeCmsSection === 'about' && (
            <div className="space-y-5">
              <div>
                <label className={labelClass}>Headline</label>
                <input
                  className={inputClass}
                  value={content.about.headline}
                  onChange={(e) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, headline: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Biography Paragraphs</label>
                <div className="mt-2 space-y-3">
                  {content.about.paragraphs.map((para, i) => (
                    <textarea
                      key={i}
                      rows={3}
                      className={inputClass}
                      value={para}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.about.paragraphs]
                          next[i] = e.target.value
                          return { ...p, about: { ...p.about, paragraphs: next } }
                        })
                      }
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className={labelClass}>Leadership Roles &amp; Affiliations</label>
                <div className="mt-2 space-y-2.5">
                  {content.about.roles.map((r, i) => (
                    <div key={r.id} className="grid gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafd] p-3 sm:grid-cols-2">
                      <input
                        className={inputClass}
                        aria-label={`Role title ${i + 1}`}
                        value={r.role}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.about.roles]
                            next[i] = { ...next[i], role: e.target.value }
                            return { ...p, about: { ...p.about, roles: next } }
                          })
                        }
                      />
                      <input
                        className={inputClass}
                        aria-label={`Organization ${i + 1}`}
                        value={r.organization}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.about.roles]
                            next[i] = { ...next[i], organization: e.target.value }
                            return { ...p, about: { ...p.about, roles: next } }
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeCmsSection === 'awards' && (
            <div className="space-y-4">
              {[...content.awards]
                .sort((a, b) => a.order - b.order)
                .map((award, idx, arr) => (
                  <div key={award.id} className="rounded-2xl border border-[#d5e1f0] bg-[#f8fafd] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#1a56db]">
                        Order #{idx + 1}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveAward(idx, -1)}
                          aria-label="Move award up"
                          className="cursor-pointer rounded-lg border border-[#cbd5e1] bg-white p-1.5 text-[#071a38] disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === arr.length - 1}
                          onClick={() => moveAward(idx, 1)}
                          aria-label="Move award down"
                          className="cursor-pointer rounded-lg border border-[#cbd5e1] bg-white p-1.5 text-[#071a38] disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      <div>
                        <label className={labelClass}>Title</label>
                        <input
                          className={inputClass}
                          value={award.title}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              awards: p.awards.map((a) =>
                                a.id === award.id ? { ...a, title: e.target.value } : a,
                              ),
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Caption</label>
                        <textarea
                          rows={2}
                          className={inputClass}
                          value={award.caption}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              awards: p.awards.map((a) =>
                                a.id === award.id ? { ...a, caption: e.target.value } : a,
                              ),
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Image Path</label>
                        <input
                          className={inputClass}
                          value={award.image}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              awards: p.awards.map((a) =>
                                a.id === award.id ? { ...a, image: e.target.value } : a,
                              ),
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {activeCmsSection === 'ventures' && (
            <div className="space-y-4">
              {content.ventures.map((v) => (
                <div key={v.id} className="rounded-2xl border border-[#d5e1f0] bg-[#f8fafd] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#071a38]">{v.name}</h3>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#334155]">
                      <input
                        type="checkbox"
                        checked={v.visibility}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            ventures: p.ventures.map((item) =>
                              item.id === v.id ? { ...item, visibility: e.target.checked } : item,
                            ),
                          }))
                        }
                      />
                      Visible
                    </label>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    <div>
                      <label className={labelClass}>Role</label>
                      <input
                        className={inputClass}
                        value={v.role}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            ventures: p.ventures.map((item) =>
                              item.id === v.id ? { ...item, role: e.target.value } : item,
                            ),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Summary</label>
                      <textarea
                        rows={2}
                        className={inputClass}
                        value={v.summary}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            ventures: p.ventures.map((item) =>
                              item.id === v.id ? { ...item, summary: e.target.value } : item,
                            ),
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeCmsSection === '9sfs' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Philosophy</label>
                <input
                  className={inputClass}
                  value={content.nineSfs.philosophy}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      nineSfs: { ...p.nineSfs, philosophy: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Positioning Statement</label>
                <input
                  className={inputClass}
                  value={content.nineSfs.positioning}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      nineSfs: { ...p.nineSfs, positioning: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>9-Step Method (Editable Descriptions)</label>
                <div className="mt-2 space-y-2">
                  {content.nineSfs.steps.map((s, idx) => (
                    <div key={s.step} className="grid grid-cols-12 gap-2">
                      <span className="col-span-3 flex items-center rounded-xl bg-[#eef4ff] px-3 font-mono text-xs font-semibold text-[#1440a8]">
                        {s.step} {s.name}
                      </span>
                      <input
                        className="col-span-9 rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#071a38]"
                        value={s.description}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.nineSfs.steps]
                            next[idx] = { ...next[idx], description: e.target.value }
                            return { ...p, nineSfs: { ...p.nineSfs, steps: next } }
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
              <p className="rounded-xl bg-[#f4f7fc] p-3 text-xs text-[#64748b]">
                All 11 categories and 99 domain items can also be edited in bulk via Export JSON → edit → Import JSON.
              </p>
            </div>
          )}

          {activeCmsSection === 'chakri-talks' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Chakradhar Pati&apos;s Role / Title (Pending)</label>
                <input
                  className={inputClass}
                  placeholder="Enter confirmed role title..."
                  value={content.chakriTalks.rolePlaceholder}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      chakriTalks: { ...p.chakriTalks, rolePlaceholder: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Official Description</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  placeholder="Enter verified Chakri Talks description..."
                  value={content.chakriTalks.descriptionPlaceholder}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      chakriTalks: { ...p.chakriTalks, descriptionPlaceholder: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Mission Statement</label>
                <input
                  className={inputClass}
                  placeholder="Enter confirmed mission..."
                  value={content.chakriTalks.missionPlaceholder}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      chakriTalks: { ...p.chakriTalks, missionPlaceholder: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Content Pillars</label>
                <input
                  className={inputClass}
                  placeholder="Enter confirmed content pillars..."
                  value={content.chakriTalks.contentPillarsPlaceholder}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      chakriTalks: { ...p.chakriTalks, contentPillarsPlaceholder: e.target.value },
                    }))
                  }
                />
              </div>

              <div className="border-t border-[#e2e8f0] pt-4">
                <p className={labelClass}>Add Approved Reel / Video Link</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <input
                    className={inputClass}
                    placeholder="Title"
                    value={newMediaTitle}
                    onChange={(e) => setNewMediaTitle(e.target.value)}
                  />
                  <input
                    className={inputClass}
                    placeholder="https://..."
                    value={newMediaUrl}
                    onChange={(e) => setNewMediaUrl(e.target.value)}
                  />
                </div>
                <input
                  className={inputClass}
                  placeholder="Short note (optional)"
                  value={newMediaNotes}
                  onChange={(e) => setNewMediaNotes(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newMediaTitle.trim() || !newMediaUrl.trim()) return
                    updateContent((p) => ({
                      ...p,
                      chakriTalks: {
                        ...p.chakriTalks,
                        mediaItems: [
                          ...p.chakriTalks.mediaItems,
                          {
                            id: `ct-${Date.now()}`,
                            title: newMediaTitle.trim(),
                            url: newMediaUrl.trim(),
                            notes: newMediaNotes.trim(),
                            published: true,
                          },
                        ],
                      },
                    }))
                    setNewMediaTitle('')
                    setNewMediaUrl('')
                    setNewMediaNotes('')
                  }}
                  className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#071a38] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Media Item
                </button>

                {content.chakriTalks.mediaItems.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {content.chakriTalks.mediaItems.map((m) => (
                      <li
                        key={m.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafd] px-3 py-2 text-xs"
                      >
                        <span className="truncate font-semibold text-[#071a38]">{m.title}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => ({
                              ...p,
                              chakriTalks: {
                                ...p.chakriTalks,
                                mediaItems: p.chakriTalks.mediaItems.filter((x) => x.id !== m.id),
                              },
                            }))
                          }
                          aria-label={`Remove ${m.title}`}
                          className="cursor-pointer text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {activeCmsSection === 'checkmate-ops' && (
            <div className="space-y-4">
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#d5e1f0] bg-[#f8fafd] p-3 text-sm font-medium text-[#071a38]">
                <input
                  type="checkbox"
                  checked={content.checkmateOps.isPublished}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      checkmateOps: { ...p.checkmateOps, isPublished: e.target.checked },
                    }))
                  }
                />
                Mark Checkmate Ops as Published (local only)
              </label>
              {[
                { key: 'role', label: 'Founder / Leadership Role' },
                { key: 'foundingDate', label: 'Founding Date' },
                { key: 'description', label: 'Official Description' },
                { key: 'services', label: 'Services' },
                { key: 'logoUrl', label: 'Logo URL / Path' },
                { key: 'mediaNotes', label: 'Media Notes' },
                { key: 'websiteUrl', label: 'Website URL' },
                { key: 'socialUrl', label: 'Social URL' },
              ].map((field) => (
                <div key={field.key}>
                  <label className={labelClass}>{field.label}</label>
                  <input
                    className={inputClass}
                    placeholder="Details to be provided"
                    value={String(content.checkmateOps[field.key as keyof typeof content.checkmateOps] ?? '')}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        checkmateOps: { ...p.checkmateOps, [field.key]: e.target.value },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {activeCmsSection === 'contact' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Primary Phone</label>
                <input
                  className={inputClass}
                  value={content.contact.primaryPhone}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, primaryPhone: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Alternate Phone</label>
                <input
                  className={inputClass}
                  value={content.contact.alternatePhone}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, alternatePhone: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  className={inputClass}
                  value={content.contact.email}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, email: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Address</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={content.contact.address}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, address: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="border-t border-[#e2e8f0] pt-4">
                <p className={labelClass}>Confirmed Social Links</p>
                <div className="mt-2 space-y-2.5">
                  {content.socials.map((soc, idx) => (
                    <div key={soc.id} className="grid gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafd] p-3 sm:grid-cols-2">
                      <input
                        className={inputClass}
                        value={soc.handle}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.socials]
                            next[idx] = { ...next[idx], handle: e.target.value }
                            return { ...p, socials: next }
                          })
                        }
                      />
                      <input
                        className={inputClass}
                        value={soc.url}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.socials]
                            next[idx] = { ...next[idx], url: e.target.value }
                            return { ...p, socials: next }
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-[#e2e8f0] bg-[#f4f7fc] px-6 py-4">
          {importFeedback && (
            <p className="mb-2.5 text-xs font-medium text-[#1440a8]">{importFeedback}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={exportJson}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#071a38] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1a56db]"
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-semibold text-[#071a38] transition hover:border-[#1a56db]"
              >
                <Upload className="h-3.5 w-3.5" />
                Import JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportFile}
              />
            </div>

            <button
              type="button"
              onClick={resetContent}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
