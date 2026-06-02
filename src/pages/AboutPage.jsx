export function AboutPage() {
  return (
    <section className="mx-auto grid w-[min(1180px,_calc(100%-2rem))] gap-6 px-4 py-8 text-white lg:px-0 lg:py-12" id="apropos">
      <div className="grid gap-1.5">
        <p className="mb-0 text-sm font-bold uppercase tracking-[0.2em] text-[#f89d34]">A propos</p>
        <h2 className="m-0 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">Une agence locale, un rendu premium.</h2>
      </div>

      <div className="max-w-[70ch] rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-8 lg:p-10">
        <p className="m-0 text-white/70 leading-8">
          Basée à Algiers, SoQuick Travel aide les voyageurs à trouver le bon
          équilibre entre budget, confort et inspiration. L&apos;objectif est simple:
          rendre la réservation plus fluide et l&apos;expérience plus mémorable.
        </p>
        <p className="m-0 mt-4 text-white/70 leading-8">
          Le design du site reflète cette promesse avec une identité chaude,
          moderne et lisible, en s&apos;appuyant sur l&apos;orange de marque et des fonds
          zinc-900 élégants.
        </p>
      </div>
    </section>
  )
}