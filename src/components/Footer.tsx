import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Mail, MapPin, Phone, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useContent } from '../context/ContentContext'

interface FooterProps {
  onReplayIntro: () => void
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const { content, openCms } = useContent()
  const { contact, socials } = content
  const year = new Date().getFullYear()

  return (
    <footer className="dark-surface relative overflow-hidden bg-[#041024] text-white">
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/35 bg-[#0c2650] font-display text-sm font-bold tracking-wider text-white">
                CP
              </span>
              <div>
                <p className="font-display text-base font-bold tracking-[0.09em] text-white">
                  CHAKRADHAR PATI
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-blue-300">
                  ARENEA DEN Edition
                </p>
              </div>
            </Link>

            <p className="mt-6 font-serif text-2xl italic leading-snug text-blue-100">
              “{content.hero.philosophy}”
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {content.hero.titlesLine}
            </p>

            {/* Confirmed Social Links ONLY */}
            <div className="mt-7 flex flex-wrap gap-3">
              {socials
                .filter((s) => s.confirmed && s.url)
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-blue-100 transition hover:border-blue-300/60 hover:bg-blue-600/25 hover:text-white"
                  >
                    <Instagram className="h-3.5 w-3.5 text-blue-300" />
                    <span>{social.handle}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-300">
              Navigation
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/awards" className="transition hover:text-white">
                  Awards &amp; Recognition
                </Link>
              </li>
              <li>
                <Link to="/ventures" className="transition hover:text-white">
                  Ventures
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Ventures Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-300">
              Ventures &amp; Pages
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/ventures/9sfs" className="transition hover:text-white">
                  9SFS EDUPRO
                </Link>
              </li>
              <li>
                <Link to="/ventures/chakri-talks" className="transition hover:text-white">
                  Chakri Talks
                </Link>
              </li>
              <li>
                <Link to="/school" className="transition hover:text-white">
                  Harshateja English Medium School
                </Link>
              </li>
              <li>
                <Link
                  to="/ventures/checkmate-ops"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <span>Checkmate Ops</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-blue-200">
                    Draft
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-300">
              Direct Contact
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`tel:${contact.primaryPhone.replace(/\s+/g, '')}`}
                    className="transition hover:text-white"
                  >
                    {contact.primaryPhone}
                  </a>
                  <a
                    href={`tel:${contact.alternatePhone.replace(/\s+/g, '')}`}
                    className="transition hover:text-white"
                  >
                    {contact.alternatePhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <a href={`mailto:${contact.email}`} className="break-all transition hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span className="leading-relaxed">{contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom utility bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {year} Chakradhar Pati. Verified supplied facts only. All supplied images &amp; logos preserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex cursor-pointer items-center gap-1.5 text-slate-300 transition hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Intro</span>
            </button>
            <button
              type="button"
              onClick={() => openCms('hero')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-slate-300 transition hover:text-white"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Manage Content (Local CMS)</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
