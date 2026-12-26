import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, SlidersHorizontal, X } from 'lucide-react'
import { useContent } from '../context/ContentContext'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/awards', label: 'Awards' },
  { to: '/ventures', label: 'Ventures' },
  { to: '/ventures/9sfs', label: '9SFS EDUPRO' },
  { to: '/school', label: 'School' },
  { to: '/contact', label: 'Contact' },
]

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { openCms, isLocalModified } = useContent()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const isVentureActive = (to: string) => {
    if (to === '/ventures') {
      return (
        pathname === '/ventures' ||
        pathname === '/ventures/chakri-talks' ||
        pathname === '/ventures/checkmate-ops'
      )
    }
    return pathname === to
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'nav-scrolled shadow-[0_8px_30px_-24px_rgba(7,26,56,0.28)]'
          : 'border-b border-transparent bg-white/95'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2"
          aria-label="Chakradhar Pati Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071a38] font-display text-sm font-bold tracking-wider text-white transition-transform duration-300 group-hover:scale-105">
            CP
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-[0.09em] text-[#071a38]">
              CHAKRADHAR PATI
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#1a56db]">
              Portfolio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const customActive = isVentureActive(item.to)
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active = item.to === '/ventures' ? customActive : isActive
                  return `relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#eef4ff] font-semibold text-[#1440a8]'
                      : 'text-[#334155] hover:bg-[#f4f7fc] hover:text-[#071a38]'
                  }`
                }}
              >
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => openCms('hero')}
            title="Open local editable CMS panel"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d5e1f0] bg-white px-3.5 py-2 text-[12px] font-medium text-[#334155] transition hover:border-[#2563eb]/45 hover:bg-[#f4f7fc] hover:text-[#071a38]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#1a56db]" />
            <span>CMS</span>
            {isLocalModified && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#2563eb]"
                aria-label="Local edits active"
              />
            )}
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-[#071a38] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#1a56db]"
          >
            Invite for a Session
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#d5e1f0] bg-white text-[#071a38] transition hover:bg-[#f4f7fc] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 top-[76px] bottom-0 z-40 flex flex-col overflow-y-auto bg-white px-6 py-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation links" className="flex flex-col gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About & Biography' },
              { to: '/awards', label: 'Awards & Recognition' },
              { to: '/ventures', label: 'Ventures Overview' },
              { to: '/ventures/9sfs', label: '9SFS EDUPRO' },
              { to: '/ventures/chakri-talks', label: 'Chakri Talks' },
              { to: '/ventures/checkmate-ops', label: 'Checkmate Ops (Draft)' },
              { to: '/school', label: 'Harshateja School' },
              { to: '/contact', label: 'Contact' },
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl border px-4 py-3.5 text-base font-medium transition ${
                    isActive
                      ? 'border-[#2563eb]/30 bg-[#eef4ff] font-semibold text-[#1440a8]'
                      : 'border-transparent text-[#071a38] hover:bg-[#f4f7fc]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#e2e8f0] pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                openCms('hero')
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#d5e1f0] bg-[#f4f7fc] px-5 py-3 text-sm font-semibold text-[#071a38]"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#1a56db]" />
              Open Editable CMS
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#071a38] px-5 py-3.5 text-sm font-semibold text-white"
            >
              Connect / Invite for a Session
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
