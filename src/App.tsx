import React, { useCallback, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ContentProvider } from './context/ContentContext'
import { CinematicPreloader } from './components/CinematicPreloader'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { CmsDrawer } from './components/CmsDrawer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { AwardsPage } from './pages/AwardsPage'
import { VenturesPage } from './pages/VenturesPage'
import { NineSfsPage } from './pages/NineSfsPage'
import { ChakriTalksPage } from './pages/ChakriTalksPage'
import { CheckmateOpsPage } from './pages/CheckmateOpsPage'
import { SchoolPage } from './pages/SchoolPage'
import { ContactPage } from './pages/ContactPage'

const PRELOADER_SESSION_KEY = 'cp_intro_seen_v1'

export const App: React.FC = () => {
  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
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

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setShowPreloader(true)
  }, [])

  return (
    <ContentProvider>
      <BrowserRouter>
        <ScrollToTop />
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
              <Route path="/ventures/checkmate-ops" element={<CheckmateOpsPage />} />
              <Route path="/school" element={<SchoolPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer onReplayIntro={handleReplayIntro} />
        </div>

        <CmsDrawer />
      </BrowserRouter>
    </ContentProvider>
  )
}

export default App
