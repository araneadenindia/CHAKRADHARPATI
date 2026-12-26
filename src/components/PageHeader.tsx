import React from 'react'

interface PageHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  accentText?: string
  children?: React.ReactNode
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  accentText,
  children,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#e2e8f0] bg-white">
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-gradient-to-bl from-[#dbeafe] via-[#eff6ff] to-transparent opacity-70 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#1a56db]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#1a56db]">
            {eyebrow}
          </span>
        </div>

        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#071a38] text-balance">
          {title}
          {accentText && (
            <span className="mt-2 block font-serif text-[clamp(1.7rem,3.4vw,2.75rem)] font-normal italic text-[#1a56db]">
              {accentText}
            </span>
          )}
        </h1>

        {subtitle && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {subtitle}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
