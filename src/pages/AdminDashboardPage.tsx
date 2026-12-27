import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Download,
  KeyRound,
  LogOut,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { ReelsCmsEditor } from '../components/ReelsCmsEditor'

const TABS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'Bio & Roles' },
  { id: 'awards', label: 'Awards' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'chakri-talks-reels', label: 'Chakri Talks Reels' },
  { id: '9sfs-reels', label: '9SFS Reels' },
  { id: '9sfs', label: '9SFS EDUPRO' },
  { id: 'chakri-talks', label: 'Chakri Talks' },
  { id: 'contact', label: 'Contact & Social' },
  { id: 'security', label: 'Password & Security' },
]

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate()
  const {
    content,
    cmsApiConfigured,
    updateContent,
    resetContent,
    exportJson,
    importJson,
  } = useContent()

  const [authState, setAuthState] = useState<'checking' | 'ok'>('checking')
  const [username, setUsername] = useState('')
  const [mustChangePassword, setMustChangePassword] = useState(false)
  const [activeTab, setActiveTab] = useState('hero')
  const [importFeedback, setImportFeedback] = useState('')

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [pwFeedback, setPwFeedback] = useState<{ type: 'ok' | 'err'; msg: string; hash?: string } | null>(null)
  const [pwLoading, setPwLoading] = useState(false)

  // Chakri Talks media item draft
  const [newMediaTitle, setNewMediaTitle] = useState('')
  const [newMediaUrl, setNewMediaUrl] = useState('')
  const [newMediaNotes, setNewMediaNotes] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.title = 'Admin Dashboard | CHAKRADHAR PATI'
    let meta = document.querySelector('meta[name="robots"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'robots')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'noindex, nofollow')

    fetch('/api/admin/session', { credentials: 'include' })
      .then(async (res) => {
        if (res.ok) {
          const data = (await res.json()) as {
            authenticated?: boolean
            username?: string
            mustChangePassword?: boolean
          }
          if (!data.authenticated) {
            navigate('/admin', { replace: true })
            return
          }
          setUsername(data.username ?? 'admin')
          setMustChangePassword(Boolean(data.mustChangePassword))
          if (data.mustChangePassword) setActiveTab('security')
          setAuthState('ok')
          return
        }
        if (res.status === 401) {
          navigate('/admin', { replace: true })
          return
        }
        // Fallback for static preview / unconfigured server auth
        if (window.sessionStorage.getItem('cp_admin_local_auth_v1') === '1') {
          setUsername('admin (local)')
          setAuthState('ok')
          return
        }
        navigate('/admin', { replace: true })
      })
      .catch(() => {
        if (window.sessionStorage.getItem('cp_admin_local_auth_v1') === '1') {
          setUsername('admin (local)')
          setAuthState('ok')
          return
        }
        navigate('/admin', { replace: true })
      })

    return () => {
      meta?.setAttribute('content', 'index, follow')
    }
  }, [navigate])

  const handleLogout = async () => {
    window.sessionStorage.removeItem('cp_admin_local_auth_v1')
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' })
    } finally {
      navigate('/admin', { replace: true })
    }
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setPwFeedback(null)
    if (newPassword.length < 10) {
      setPwFeedback({ type: 'err', msg: 'New password must be at least 10 characters long.' })
      return
    }
    if (newPassword !== confirmPassword) {
      setPwFeedback({ type: 'err', msg: 'New password and confirmation do not match.' })
      return
    }

    setPwLoading(true)
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        message?: string
        newHash?: string
      }
      if (!res.ok || !data.ok) {
        setPwFeedback({ type: 'err', msg: data.error ?? 'Failed to update password.' })
        return
      }
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setPwFeedback({
        type: 'ok',
        msg: data.message ?? 'Password hash generated.',
        hash: data.newHash,
      })
    } catch {
      setPwFeedback({ type: 'err', msg: 'Unable to reach server password endpoint.' })
    } finally {
      setPwLoading(false)
    }
  }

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

  if (authState === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#041024] text-blue-200">
        <p className="font-mono text-xs uppercase tracking-[0.22em]">Checking authorization...</p>
      </div>
    )
  }

  const labelClass = 'block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#475569]'
  const inputClass =
    'mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm text-[#071a38] focus:border-[#1a56db] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/25'

  return (
    <div className="min-h-screen bg-[#f4f7fc] text-[#071a38]">
      {/* Private Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#d5e1f0] bg-[#041024] text-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-display text-xs font-bold tracking-wider text-white">
              CP
            </span>
            <div>
              <p className="font-display text-sm font-bold tracking-wide text-white">
                Private Admin Dashboard
              </p>
              <p className="font-mono text-[10px] text-blue-300">Signed in as {username}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-blue-100 transition hover:bg-white/10 sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#071a38] transition hover:bg-blue-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {mustChangePassword && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold">Temporary password change required</p>
              <p className="mt-0.5">
                Please replace your temporary password under the{' '}
                <strong>Password &amp; Security</strong> tab and update{' '}
                <code className="rounded bg-amber-100 px-1 font-mono">ADMIN_PASSWORD_HASH</code> in
                your server environment secrets with{' '}
                <code className="rounded bg-amber-100 px-1 font-mono">
                  ADMIN_REQUIRE_PASSWORD_CHANGE=false
                </code>
                .
              </p>
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d5e1f0] bg-white px-5 py-3.5 text-xs text-[#475569]">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-[#1a56db]" />
            <span>
              {cmsApiConfigured ? (
                <>Cloud CMS endpoint configured.</>
              ) : (
                <>
                  Edits persist in browser <code className="rounded bg-[#eef4ff] px-1 font-mono">localStorage</code>. Use{' '}
                  <strong>Export JSON</strong> to commit updated content to production.
                </>
              )}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#071a38] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1a56db]"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-4 py-1.5 text-xs font-semibold text-[#071a38]"
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
            </button>
            <button
              type="button"
              onClick={resetContent}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImportFile}
            />
          </div>
        </div>
        {importFeedback && (
          <p className="mb-4 text-xs font-semibold text-[#1440a8]">{importFeedback}</p>
        )}

        {/* Section Tabs */}
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeTab === t.id
                  ? 'border-[#071a38] bg-[#071a38] text-white'
                  : 'border-[#d5e1f0] bg-white text-[#475569] hover:border-[#1a56db] hover:text-[#071a38]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Active Panel */}
        <div className="rounded-[26px] border border-[#d5e1f0] bg-white p-6 shadow-xs sm:p-8">
          {activeTab === 'hero' && (
            <div className="max-w-3xl space-y-4">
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

          {activeTab === 'about' && (
            <div className="max-w-4xl space-y-5">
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

          {activeTab === 'awards' && (
            <div className="max-w-3xl space-y-4">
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
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          className={inputClass}
                          placeholder="Year (optional)"
                          value={award.year ?? ''}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              awards: p.awards.map((a) =>
                                a.id === award.id
                                  ? { ...a, year: e.target.value.trim() || undefined }
                                  : a,
                              ),
                            }))
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="Image path"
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

          {activeTab === 'ventures' && (
            <div className="max-w-3xl space-y-4">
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
              ))}
            </div>
          )}

          {activeTab === 'chakri-talks-reels' && (
            <div className="max-w-3xl">
              <ReelsCmsEditor
                accountName="Chakri Talks"
                instagramHandle={content.chakriTalks.instagramHandle}
                instagramUrl={content.chakriTalks.instagramUrl}
                reels={content.chakriTalks.reels}
                onChange={(nextReels) =>
                  updateContent((p) => ({
                    ...p,
                    chakriTalks: { ...p.chakriTalks, reels: nextReels },
                  }))
                }
              />
            </div>
          )}

          {activeTab === '9sfs-reels' && (
            <div className="max-w-3xl">
              <ReelsCmsEditor
                accountName="9SFS EDUPRO"
                instagramHandle={content.nineSfs.instagramHandle}
                instagramUrl={content.nineSfs.instagramUrl}
                reels={content.nineSfs.reels}
                onChange={(nextReels) =>
                  updateContent((p) => ({
                    ...p,
                    nineSfs: { ...p.nineSfs, reels: nextReels },
                  }))
                }
              />
            </div>
          )}

          {activeTab === '9sfs' && (
            <div className="max-w-3xl space-y-4">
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
              <div className="space-y-2">
                {content.nineSfs.steps.map((s, idx) => (
                  <div key={s.step} className="grid grid-cols-12 gap-2">
                    <span className="col-span-3 flex items-center rounded-xl bg-[#eef4ff] px-3 font-mono text-xs font-semibold text-[#1440a8]">
                      {s.step} {s.name}
                    </span>
                    <input
                      className="col-span-9 rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 text-sm"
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
          )}

          {activeTab === 'chakri-talks' && (
            <div className="max-w-3xl space-y-4">
              <div>
                <label className={labelClass}>Role / Title</label>
                <input
                  className={inputClass}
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
                <p className={labelClass}>Add Additional Approved Video Link</p>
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
                  Add Link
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

          {activeTab === 'contact' && (
            <div className="max-w-3xl space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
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

          {activeTab === 'security' && (
            <form onSubmit={handlePasswordChange} className="max-w-xl space-y-4">
              <div className="flex items-center gap-2.5">
                <KeyRound className="h-5 w-5 text-[#1a56db]" />
                <h2 className="font-display text-xl font-bold text-[#071a38]">
                  Rotate Admin Password
                </h2>
              </div>
              <p className="text-sm text-[#475569]">
                Generate a new salted <code className="rounded bg-[#eef4ff] px-1 font-mono text-xs">scrypt</code> password hash on the server to replace your temporary password.
              </p>

              <div>
                <label className={labelClass}>Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>New Password (min 10 chars)</label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Confirm New Password</label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              {pwFeedback && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    pwFeedback.type === 'ok'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  <p className="font-semibold">{pwFeedback.msg}</p>
                  {pwFeedback.hash && (
                    <pre className="mt-2 overflow-x-auto rounded-lg bg-[#071a38] p-3 font-mono text-[10px] text-blue-100">
                      ADMIN_PASSWORD_HASH={pwFeedback.hash}
                      {'\n'}ADMIN_REQUIRE_PASSWORD_CHANGE=false
                    </pre>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={pwLoading}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#071a38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a56db] disabled:opacity-60"
              >
                <KeyRound className="h-4 w-4" />
                <span>{pwLoading ? 'Generating hash...' : 'Generate New Password Hash'}</span>
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}

