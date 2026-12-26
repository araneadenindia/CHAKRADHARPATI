import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface InfographicModalProps {
  open: boolean
  imageSrc: string
  onClose: () => void
  triggerRef?: React.RefObject<HTMLElement | null>
}

export const InfographicModal: React.FC<InfographicModalProps> = ({
  open,
  imageSrc,
  onClose,
  triggerRef,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      triggerRef?.current?.focus()
    }
  }, [open, onClose, triggerRef])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Original 9SFS EDUPRO 99 Domains Infographic Reference"
      className="fixed inset-0 z-[125] flex items-center justify-center bg-[#041024]/92 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e2e8f0] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1a56db]">
              Source Reference • Asset 09
            </p>
            <h3 className="font-display text-base font-bold text-[#071a38] sm:text-lg">
              9SFS EDUPRO — 99 Domains &amp; 9-Step Method Infographic
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close infographic viewer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d5e1f0] bg-[#f4f7fc] text-[#071a38] transition hover:bg-[#071a38] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-auto bg-[#f4f7fc] p-4 sm:p-6">
          <img
            src={imageSrc}
            alt="Original 9SFS EDUPRO overview infographic listing 99 communication domains in 11 categories and the 9-step method"
            className="mx-auto h-auto w-full max-w-[900px] rounded-xl border border-[#d5e1f0] bg-white shadow-sm"
          />
        </div>
      </div>
    </div>
  )
}
