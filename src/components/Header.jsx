import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { NavLink, useLocation } from 'react-router-dom'

const navigation = [
  { label: 'Accueil', path: '/accueil' },
  { label: 'A propos', path: '/apropos' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Contact', path: '/contact' },
]

const desktopLinkClass = ({ isActive }) =>
  [
    'rounded-full px-4 py-3 text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:bg-white/5 hover:text-white',
    isActive ? 'border border-[#f26718]/30 bg-[#f26718]/15 text-white' : 'text-white/70',
  ].join(' ')

const mobileLinkClass = ({ isActive }) =>
  [
    'rounded-2xl px-4 py-3 text-sm font-medium transition duration-200 hover:bg-white/5 hover:text-white',
    isActive ? 'border border-[#f26718]/30 bg-[#f26718]/15 text-white' : 'text-white/75',
  ].join(' ')

function DesktopHeader() {
  return (
    <header className="mx-auto hidden w-[min(1180px,_calc(100%-2rem))] items-center justify-between gap-6 pb-3 px-4 pt-6 min-[801px]:flex xl:px-0">
      <NavLink className="flex items-center gap-3 no-underline" to="/accueil" aria-label="SoQuick Travel home">
        <img
          src={logo}
          alt="SoQuick Travel"
          className="h-14 w-14 rounded-2xl border border-white/10 bg-white/5 p-1.5 object-contain shadow-[0_10px_30px_rgba(0,0,0,0.2)] xl:h-16 xl:w-16"
        />
        <span className="grid leading-tight">
          <strong className="text-base font-semibold tracking-wide text-white">SoQuick Travel</strong>
          <small className="text-sm text-white/70">Agence de voyage, Algiers</small>
        </span>
      </NavLink>

      <nav className="flex flex-wrap items-center justify-end gap-2" aria-label="Primary">
        {navigation.map((item) => (
          <NavLink key={item.path} to={item.path} className={desktopLinkClass}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function CompactHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="mx-auto flex w-[min(1180px,_calc(100%-1rem))] flex-col gap-3 px-4 pt-5 min-[801px]:hidden ">
      <div className="flex items-center justify-between gap-3">
        <NavLink className="flex items-center no-underline" to="/accueil" aria-label="SoQuick Travel home">
          <img
            src={logo}
            alt="SoQuick Travel"
            className="h-16 w-16 rounded-2xl border border-white/10 bg-white/5 p-1.5 object-contain shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:h-20 sm:w-20"
          />
        </NavLink>

        <button
          type="button"
          className="inline-flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:bg-white/10"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation-mobile"
          onClick={() => setIsMenuOpen((value) => !value)}
        >
          <span className={`h-0.5 w-5 rounded-full bg-current transition duration-200 ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 rounded-full bg-current transition duration-200 ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 rounded-full bg-current transition duration-200 ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      <nav
        id="primary-navigation-mobile"
        aria-label="Primary"
        className={[
          'grid gap-2 mb-2 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/95 p-2 shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 ease-out',
          isMenuOpen ? 'max-h-72 translate-y-0 opacity-100' : 'max-h-0 -translate-y-2 opacity-0 pointer-events-none',
        ].join(' ')}
      >
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={mobileLinkClass}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export function Header() {
  return (
    <>
      <DesktopHeader />
      <CompactHeader />
    </>
  )
}