const destinations = [
  {
    name: 'Tunisia Escape',
    summary: 'Coastal resorts, medinas, and easy cultural weekends from Algiers.',
    highlight: '5 days from DZD 49,900',
  },
  {
    name: 'Egypt Explorer',
    summary: 'Cairo, Nile views, and timeless desert landmarks for a bigger trip.',
    highlight: '7 days from DZD 89,500',
  },
  {
    name: 'Marrakech Colors',
    summary: 'Design hotels, souks, and a warm city break with rich textures.',
    highlight: '4 days from DZD 57,000',
  },
  {
    name: 'Istanbul Lights',
    summary: 'Bridge between continents with food, history, and skyline views.',
    highlight: '6 days from DZD 112,000',
  },
]

export function DestinationsPage() {
  return (
    <section className="mx-auto w-[min(1180px,_calc(100%-2rem))] px-4 py-8 text-white lg:px-0 lg:py-12" id="destinations">
      <div className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f89d34]">Destinations</p>
          <h2 className="m-0 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">Exemples de séjours à explorer.</h2>
        </div>
        <p className="m-0 text-white/70 leading-8">
          Des idées fictives pour poser la direction visuelle avant d&apos;ajouter les
          offres réelles.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {destinations.map((destination) => (
          <article key={destination.name} className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5 text-white shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
            <div className="mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#f26718] to-[#f89d34]" />
            <h3 className="m-0 mb-3 text-xl font-semibold tracking-[-0.02em]">{destination.name}</h3>
            <p className="m-0 leading-7 text-white/70">{destination.summary}</p>
            <strong className="mt-3 inline-block text-[#fff2e5]">{destination.highlight}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}