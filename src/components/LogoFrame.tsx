import React from 'react'

interface LogoFrameProps {
  src?: string
  alt: string
  variant?: 'white' | 'dark' | 'framed'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * Renders supplied official logos without distorting proportions or altering original colors.
 * - 'dark': tailored medallion container for the circular 9SFS badge on black ground.
 * - 'white': clean white gallery plate for Chakri Talks logo.
 * - 'framed': balanced archival frame for the Harshateja School emblem.
 */
export const LogoFrame: React.FC<LogoFrameProps> = ({
  src,
  alt,
  variant = 'white',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-24 w-24',
    lg: 'h-36 w-36 sm:h-40 sm:w-40',
  }[size]

  if (!src) {
    return (
      <div
        className={`flex ${sizeClasses} items-center justify-center rounded-2xl border border-dashed border-[#b8c9e0] bg-[#f4f7fc] text-center ${className}`}
      >
        <span className="px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
          Logo Pending
        </span>
      </div>
    )
  }

  if (variant === 'dark') {
    return (
      <div
        className={`flex ${sizeClasses} shrink-0 items-center justify-center overflow-hidden rounded-full bg-black p-1 ring-2 ring-[#d5e1f0] shadow-[0_12px_30px_-14px_rgba(7,26,56,0.45)] ${className}`}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-full object-contain"
          loading="lazy"
        />
      </div>
    )
  }

  if (variant === 'framed') {
    return (
      <div
        className={`flex ${sizeClasses} shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#d5e1f0] bg-[#e9e8e4] shadow-[0_12px_28px_-16px_rgba(7,26,56,0.22)] ${className}`}
      >
        <img src={src} alt={alt} className="h-full w-full object-contain" loading="lazy" />
      </div>
    )
  }

  return (
    <div
      className={`flex ${sizeClasses} shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-2 shadow-[0_12px_28px_-16px_rgba(7,26,56,0.16)] ${className}`}
    >
      <img src={src} alt={alt} className="h-full w-full object-contain" loading="lazy" />
    </div>
  )
}
