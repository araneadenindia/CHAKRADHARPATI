import React, { useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  ImagePlus,
  Instagram,
  Plus,
  Star,
  Trash2,
} from 'lucide-react'
import type { InstagramReelItem } from '../types/content'
import { parseInstagramReelUrl } from '../utils/instagram'

interface ReelsCmsEditorProps {
  accountName: string
  instagramHandle: string
  instagramUrl: string
  reels: InstagramReelItem[]
  onChange: (nextReels: InstagramReelItem[]) => void
}

export const ReelsCmsEditor: React.FC<ReelsCmsEditorProps> = ({
  accountName,
  instagramHandle,
  instagramUrl,
  reels,
  onChange,
}) => {
  const [urlInput, setUrlInput] = useState('')
  const [titleInput, setTitleInput] = useState('')
  const [thumbInput, setThumbInput] = useState('')
  const [notesInput, setNotesInput] = useState('')
  const [bulkInput, setBulkInput] = useState('')
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)
  const thumbFileRef = useRef<HTMLInputElement>(null)

  const sorted = [...reels].sort((a, b) => a.order - b.order)
  const labelClass = 'block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#475569]'
  const inputClass =
    'mt-1 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#071a38] focus:border-[#1a56db] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/25'

  const normalizeOrders = (list: InstagramReelItem[]) =>
    list.map((item, idx) => ({ ...item, order: idx + 1 }))

  const handleAddSingle = () => {
    const parsed = parseInstagramReelUrl(urlInput)
    if (!parsed) {
      setFeedback({
        type: 'err',
        msg: 'Enter a valid public Instagram Reel/Post URL (e.g. https://www.instagram.com/reel/SHORTCODE/).',
      })
      return
    }
    const nextItem: InstagramReelItem = {
      id: `reel-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      url: parsed.canonicalUrl,
      shortcode: parsed.shortcode,
      title: titleInput.trim() || `${accountName} Reel`,
      thumbnailUrl: thumbInput.trim() || undefined,
      notes: notesInput.trim() || undefined,
      order: sorted.length + 1,
      published: true,
      featured: false,
    }
    onChange(normalizeOrders([...sorted, nextItem]))
    setUrlInput('')
    setTitleInput('')
    setThumbInput('')
    setNotesInput('')
    setFeedback({ type: 'ok', msg: `Added reel ${parsed.shortcode}.` })
  }

  const handleBulkImport = () => {
    const lines = bulkInput
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
    if (!lines.length) return

    const existingCodes = new Set(sorted.map((r) => r.shortcode).filter(Boolean))
    const additions: InstagramReelItem[] = []
    let skipped = 0

    for (const line of lines) {
      const parsed = parseInstagramReelUrl(line)
      if (!parsed || existingCodes.has(parsed.shortcode)) {
        skipped++
        continue
      }
      existingCodes.add(parsed.shortcode)
      additions.push({
        id: `reel-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        url: parsed.canonicalUrl,
        shortcode: parsed.shortcode,
        title: `${accountName} Reel (${parsed.shortcode})`,
        order: sorted.length + additions.length + 1,
        published: true,
        featured: false,
      })
    }

    if (additions.length > 0) {
      onChange(normalizeOrders([...sorted, ...additions]))
      setBulkInput('')
    }
    setFeedback({
      type: additions.length > 0 ? 'ok' : 'err',
      msg: `Imported ${additions.length} reel${additions.length === 1 ? '' : 's'}${
        skipped > 0 ? ` (${skipped} invalid or duplicate skipped)` : ''
      }.`,
    })
  }

  const handleFileToDataUrl = (file: File, callback: (dataUrl: string) => void) => {
    if (file.size > 650 * 1024) {
      setFeedback({
        type: 'err',
        msg: 'Thumbnail file is larger than 650 KB — use a smaller image or an external https:// URL to avoid localStorage quota limits.',
      })
      return
    }
    const reader = new FileReader()
    reader.onload = () => callback(String(reader.result ?? ''))
    reader.readAsDataURL(file)
  }

  const moveReel = (idx: number, dir: -1 | 1) => {
    const target = idx + dir
    if (target < 0 || target >= sorted.length) return
    const copy = [...sorted]
    const tmp = copy[idx]
    copy[idx] = copy[target]
    copy[target] = tmp
    onChange(normalizeOrders(copy))
  }

  const updateReel = (id: string, patch: Partial<InstagramReelItem>) => {
    onChange(sorted.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  const deleteReel = (id: string) => {
    onChange(normalizeOrders(sorted.filter((r) => r.id !== id)))
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d5e1f0] bg-[#f4f7fc] p-4 text-xs leading-relaxed text-[#334155]">
        <div className="flex items-center justify-between gap-2">
          <strong className="inline-flex items-center gap-1.5 text-[#071a38]">
            <Instagram className="h-3.5 w-3.5 text-[#1a56db]" />
            {accountName} ({instagramHandle})
          </strong>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1440a8] underline"
          >
            Open profile ↗
          </a>
        </div>
        <p className="mt-1.5 text-[#475569]">
          No Instagram scraping or frontend API tokens are used. Paste official public Reel URLs
          below (supports official Instagram Embed preview &amp; direct Reel redirect).
        </p>
      </div>

      {/* Add Single Reel */}
      <div className="rounded-2xl border border-[#d5e1f0] bg-white p-4">
        <h3 className="font-display text-sm font-bold text-[#071a38]">Add Instagram Reel</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass}>Instagram Reel URL *</label>
            <input
              className={inputClass}
              placeholder="https://www.instagram.com/reel/SHORTCODE/"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Reel Title</label>
            <input
              className={inputClass}
              placeholder="Title displayed on the reel card"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Thumbnail URL (Optional) or Upload Image</label>
            <div className="flex gap-2">
              <input
                className={inputClass}
                placeholder="https://... or /assets/..."
                value={thumbInput}
                onChange={(e) => setThumbInput(e.target.value)}
              />
              <button
                type="button"
                onClick={() => thumbFileRef.current?.click()}
                title="Upload thumbnail image"
                className="mt-1 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-[#f4f7fc] px-3 py-2 text-xs font-semibold text-[#071a38] hover:border-[#1a56db]"
              >
                <ImagePlus className="h-4 w-4 text-[#1a56db]" />
                <span>Upload</span>
              </button>
              <input
                ref={thumbFileRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileToDataUrl(file, (d) => setThumbInput(d))
                  e.target.value = ''
                }}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Short Note (Optional)</label>
            <input
              className={inputClass}
              placeholder="Brief caption or topic label"
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={handleAddSingle}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#071a38] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1a56db]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Reel</span>
          </button>
        </div>
      </div>

      {/* Bulk URL Import */}
      <div className="rounded-2xl border border-dashed border-[#b8c9e0] bg-[#f8fafd] p-4">
        <label className={labelClass}>Bulk Import Reel URLs (one per line)</label>
        <textarea
          rows={3}
          className={inputClass}
          placeholder={`https://www.instagram.com/reel/CODE1/\nhttps://www.instagram.com/reel/CODE2/`}
          value={bulkInput}
          onChange={(e) => setBulkInput(e.target.value)}
        />
        <button
          type="button"
          onClick={handleBulkImport}
          className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-semibold text-[#071a38] transition hover:border-[#1a56db]"
        >
          <Plus className="h-3.5 w-3.5 text-[#1a56db]" />
          <span>Import Valid URLs</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
            feedback.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{feedback.msg}</span>
        </div>
      )}

      {/* Existing Reels List */}
      <div className="space-y-3">
        <p className={labelClass}>
          Managed Reels ({sorted.length})
        </p>

        {sorted.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#cbd5e1] p-6 text-center text-xs text-[#64748b]">
            No reels imported yet. Add public Instagram Reel URLs above to populate the homepage carousel.
          </p>
        ) : (
          sorted.map((reel, idx) => (
            <div key={reel.id} className="rounded-2xl border border-[#d5e1f0] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#1a56db]">
                  #{String(idx + 1).padStart(2, '0')} {reel.shortcode ? `• ${reel.shortcode}` : ''}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateReel(reel.id, { featured: !reel.featured })}
                    title="Toggle featured badge"
                    className={`cursor-pointer rounded-lg border p-1.5 transition ${
                      reel.featured
                        ? 'border-amber-300 bg-amber-50 text-amber-600'
                        : 'border-[#cbd5e1] bg-white text-[#64748b] hover:text-[#071a38]'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${reel.featured ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateReel(reel.id, { published: !reel.published })}
                    title={reel.published ? 'Published (click to hide)' : 'Hidden (click to publish)'}
                    className={`cursor-pointer rounded-lg border p-1.5 transition ${
                      reel.published
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                        : 'border-[#cbd5e1] bg-slate-100 text-slate-500'
                    }`}
                  >
                    {reel.published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveReel(idx, -1)}
                    aria-label="Move reel up"
                    className="cursor-pointer rounded-lg border border-[#cbd5e1] bg-white p-1.5 text-[#071a38] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sorted.length - 1}
                    onClick={() => moveReel(idx, 1)}
                    aria-label="Move reel down"
                    className="cursor-pointer rounded-lg border border-[#cbd5e1] bg-white p-1.5 text-[#071a38] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteReel(reel.id)}
                    aria-label={`Delete ${reel.title}`}
                    className="cursor-pointer rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <input
                  className={inputClass}
                  aria-label="Reel title"
                  placeholder="Reel title"
                  value={reel.title}
                  onChange={(e) => updateReel(reel.id, { title: e.target.value })}
                />
                <input
                  className={inputClass}
                  aria-label="Reel URL"
                  placeholder="Instagram Reel URL"
                  value={reel.url}
                  onChange={(e) => {
                    const parsed = parseInstagramReelUrl(e.target.value)
                    updateReel(reel.id, {
                      url: e.target.value,
                      shortcode: parsed?.shortcode ?? reel.shortcode,
                    })
                  }}
                />
                <input
                  className={inputClass}
                  aria-label="Thumbnail URL"
                  placeholder="Thumbnail URL (optional)"
                  value={reel.thumbnailUrl ?? ''}
                  onChange={(e) => updateReel(reel.id, { thumbnailUrl: e.target.value || undefined })}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

