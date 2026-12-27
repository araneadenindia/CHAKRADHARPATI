import React, { useCallback, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ContentProvider } from './context/ContentContext'
import { CinematicPreloader } from './components/CinematicPreloader'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { AwardsPage } from './pages/AwardsPage'
import { VenturesPage } from './pages/VenturesPage'
import { NineSfsPage } from './pages/NineSfsPage'
import { ChakriTalksPage } from './pages/ChakriTalksPage'
import { SchoolPage } from './pages/SchoolPage'
import { ContactPage } from './pages/ContactPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { AdminDashboardPage } from './pages/AdminDashboardPage'

const PRELOADER_SESSION_KEY = 'cp_intro_seen_v1'

const AppLayout: React.FC = () => {
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin')

  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
      return false
    }
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return false
      return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== '1'
    } catch {
      return false
    }
  })

  const handlePreloaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1')
    } catch {
      // ignore
    }
    setShowPreloader(false)
  }, [])

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {showPreloader && <CinematicPreloader onComplete={handlePreloaderComplete} />}

      <div className="flex min-h-screen flex-col bg-white text-[#071a38]">
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/ventures" element={<VenturesPage />} />
            <Route path="/ventures/9sfs" element={<NineSfsPage />} />
            <Route path="/ventures/chakri-talks" element={<ChakriTalksPage />} />
            <Route path="/school" element={<SchoolPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export const App: React.FC = () => {
  return (
    <ContentProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
      </BrowserRouter>
    </ContentProvider>
  )
}

export default App
