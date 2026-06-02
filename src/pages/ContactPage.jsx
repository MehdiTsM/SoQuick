export function ContactPage() {
  return (
    <section className="mx-auto grid w-[min(1180px,_calc(100%-2rem))] gap-6 px-4 py-8 text-white lg:grid-cols-2 lg:px-0 lg:py-12" id="contact">
      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f89d34]">Contact</p>
        <h2 className="m-0 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">Parlez-nous de votre prochain départ.</h2>
        <p className="mt-4 text-white/70 leading-8">
          Partagez votre budget, la période idéale et le type de séjour souhaité.
          Nous vous préparons une proposition claire et rapide.
        </p>
      </div>

      <div className="grid gap-3 rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
        <div className="rounded-[1.35rem] border border-white/10 bg-white/5 px-5 py-4">
          <span className="text-sm text-white/70">Adresse</span>
          <strong className="mt-1 block text-base font-semibold">Algiers, Algeria</strong>
        </div>
        <div className="rounded-[1.35rem] border border-white/10 bg-white/5 px-5 py-4">
          <span className="text-sm text-white/70">Email</span>
          <strong className="mt-1 block text-base font-semibold">hello@soquicktravel.dz</strong>
        </div>
        <div className="rounded-[1.35rem] border border-white/10 bg-white/5 px-5 py-4">
          <span className="text-sm text-white/70">Téléphone</span>
          <strong className="mt-1 block text-base font-semibold">+213 00 00 00 00</strong>
        </div>
      </div>
    </section>
  )
}