import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { DestinationsPage } from './pages/DestinationsPage'
import { HomePage } from './pages/HomePage'

import { Footer } from './components/Footer'
import { Header } from './components/Header'

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,103,24,0.22),transparent_28%),radial-gradient(circle_at_top_right,rgba(248,157,52,0.16),transparent_24%),linear-gradient(180deg,#111113_0%,#09090b_45%,#111113_100%)]" />
        <div className="bg-glow-orb bg-glow-orb-one" />
        <div className="bg-glow-orb bg-glow-orb-two" />
        <div className="bg-glow-orb bg-glow-orb-three" />
        <div className="bg-particle bg-particle-one" />
        <div className="bg-particle bg-particle-two" />
        <div className="bg-particle bg-particle-three" />
        <div className="bg-particle bg-particle-four" />
        <div className="bg-particle bg-particle-five" />
        <div className="relative flex min-h-screen flex-col pt-[5.75rem] min-[801px]:pt-[6.75rem]">
          <div className="fixed inset-x-0 top-0 z-50 overflow-hidden border-b-2 border-[#f26718]/75 bg-[linear-gradient(180deg,rgba(9,9,11,0.98)_0%,rgba(9,9,11,0.84)_100%)] shadow-[0_14px_50px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f26718]/80 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(242,103,24,0.14),transparent_45%)]" />
            <div className="relative z-10">
              <Header />
            </div>
          </div>

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/accueil" replace />} />
              <Route path="/accueil" element={<HomePage />} />
              <Route path="/apropos" element={<AboutPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/accueil" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
