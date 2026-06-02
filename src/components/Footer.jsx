import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Accueil', path: '/accueil' },
  { label: 'A propos', path: '/apropos' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Contact', path: '/contact' },
]

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,rgba(14,14,16,0.96)_0%,rgba(9,9,11,0.98)_100%)] px-0 py-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f26718]/80 to-transparent" />
      <div className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-[#f26718]/12 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-44 w-44 rounded-full bg-[#f89d34]/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1180px] px-5 sm:px-6 lg:px-8 xl:px-0">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr_0.95fr] lg:gap-10">
          <div className="space-y-4">
            <div>
              <strong className="block text-2xl font-semibold tracking-wide sm:text-3xl">SoQuick Travel</strong>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Une agence de voyage basée à Algiers, spécialisée dans les séjours modernes,
                rapides et bien pensés pour partir l’esprit léger.
              </p>
            </div>


          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">Navigation</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {links.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75 no-underline transition duration-200 hover:-translate-y-0.5 hover:border-[#f26718]/40 hover:bg-[#f26718]/12 hover:text-white"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-[#f26718]/20 bg-[#f26718]/10 p-5 shadow-[0_18px_45px_rgba(242,103,24,0.14)]">
            <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f89d34]">Besoin d’aide ?</h2>
            <p className="mt-3 text-sm leading-7 text-white/75 sm:text-base">
              Parlez-nous de votre projet, et nous vous aidons à construire un voyage clair,
              rapide et adapté à vos envies.
            </p>

            <NavLink
              to="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#f26718] px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#d95c14]"
            >
              Nous contacter
            </NavLink>
          </div>
        </div>

        <div className="relative mt-8 border-t border-white/10 pt-5 text-xs text-white/50 sm:text-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SoQuick Travel. Tous droits réservés.</p>
            <p>Algiers, Algérie · Séjours, circuits et escapades sur mesure</p>
          </div>
        </div>
      </div>
    </footer>
  )
}