import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const features = [
	'Agence basée à Alger',
	'Planification de voyage sur mesure',
	'Vols, hôtels et transferts',
	'Forfaits pour familles, couples et groupes',
]

const destinations = [
	{
		name: 'Tunisie',
		description: 'Des escapades côtières faciles, des resorts balnéaires et des pauses culturelles rapides depuis Alger.',
		image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
	},
	{
		name: 'Égypte',
		description: 'Un voyage plus riche avec Le Caire, le Nil et des monuments intemporels.',
		image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1200&q=80',
	},
	{
		name: 'Marrakech',
		description: 'Une ambiance chaleureuse, des séjours boutique et des marchés locaux colorés.',
		image: 'https://images.unsplash.com/photo-1597212618440-806362d1b7f2?auto=format&fit=crop&w=1200&q=80',
	},
]

export function HomePage() {
	return (
		<>
			<section className="mx-auto flex w-[min(1180px,_calc(100%-2rem))] flex-col gap-6 px-4 pb-8 pt-10 text-white lg:px-0 lg:pt-20" id="accueil">
				<div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-10 lg:p-16">
					<div className="flex flex-col gap-6 lg:flex-row lg:items-center">
						<div className="max-w-2xl">
							<p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f89d34]">Voyagez mieux depuis Alger</p>
							<h1 className="max-w-[11ch] text-4xl font-semibold leading-[1] tracking-[-0.04em] sm:text-5xl lg:text-[clamp(2.5rem,4.8vw,4.4rem)]">
								Des voyages modernes, fluides et inspirants pour chaque envie.
							</h1>
							<p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
								SoQuick Travel compose des escapades sur mesure vers des destinations
								tendance, avec une approche rapide, claire et élégante.
							</p>
						</div>

						<img
							src={logo}
							alt="Logo SoQuick Travel"
							className="mx-auto h-28 w-28 shrink-0 rounded-[2rem] border border-white/10 bg-white/5 p-4 object-contain shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:h-36 sm:w-36 lg:mx-0 lg:h-44 lg:w-44"
						/>
					</div>

					<div className="mt-8 flex flex-wrap gap-3">
						<Link className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#f26718] to-[#f89d34] px-5 py-3.5 font-bold text-[#1c1209] shadow-[0_14px_40px_rgba(242,103,24,0.28)] transition hover:-translate-y-0.5" to="/destinations">
							Voir les destinations
						</Link>
						<Link className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10" to="/contact">
							Planifier un voyage
						</Link>
					</div>

					<div className="mt-8 flex flex-wrap gap-3">
						{features.map((feature) => (
							<div key={feature} className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90">
								{feature}
							</div>
						))}
					</div>
				</div>

				<aside className="grid content-start gap-4 rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(242,103,24,0.32),transparent_38%),linear-gradient(180deg,rgba(39,39,42,0.92),rgba(24,24,27,0.94))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-8 lg:p-10">
					<div className="w-fit rounded-full bg-gradient-to-br from-[#f89d34] to-[#f26718] px-3 py-2 text-xs font-bold text-[#1c1209]">
						Prise en charge rapide
					</div>
					<h2 className="m-0 text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
						Le bon voyage, sans friction.
					</h2>
					<p className="m-0 text-white/70 leading-7">
						Itinéraires simples, conseils personnalisés et packages pensés pour
						partir vite sans sacrifier la qualité.
					</p>

					<div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-1">
						<article className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
							<strong className="block text-[1.35rem] font-semibold">12+</strong>
							<span className="text-sm text-white/70">années d&apos;expérience</span>
						</article>
						<article className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
							<strong className="block text-[1.35rem] font-semibold">24h</strong>
							<span className="text-sm text-white/70">réponse moyenne</span>
						</article>
						<article className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
							<strong className="block text-[1.35rem] font-semibold">100%</strong>
							<span className="text-sm text-white/70">conseil humain</span>
						</article>
					</div>
				</aside>
			</section>

			<section className="mx-auto w-[min(1180px,_calc(100%-2rem))] px-4 py-4 text-white lg:px-0 lg:py-8">
				<div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-10 lg:p-12">
					<div className="max-w-3xl">
						<p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f89d34]">Destinations</p>
						<h2 className="text-3xl font-semibold leading-[1] tracking-[-0.04em] sm:text-4xl lg:text-[clamp(2rem,3vw,2.75rem)]">
							Quelques idées de voyages pour commencer à rêver.
						</h2>
						<p className="mt-4 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
							Nous construisons chaque voyage autour de l&apos;expérience que vous
							souhaitez, des escapades proches aux séjours plus riches en découvertes.
						</p>
					</div>

					<div className="mt-8 grid gap-4 md:grid-cols-3">
						{destinations.map((destination) => (
							<article key={destination.name} className="rounded-[1.5rem] border border-white/10 bg-zinc-950/40 p-5 shadow-[0_16px_50px_rgba(0,0,0,0.18)]">
								<img
									src={destination.image}
									alt={destination.name}
									className="mb-4 h-44 w-full rounded-[1rem] object-cover"
									loading="lazy"
								/>
								<div className="mb-4 h-1.5 w-12 rounded-full bg-gradient-to-r from-[#f26718] to-[#f89d34]" />
								<h3 className="mb-2 text-xl font-semibold text-white">{destination.name}</h3>
								<p className="text-sm leading-7 text-white/70">{destination.description}</p>
							</article>
						))}
					</div>

					<div className="mt-8 flex justify-center">
						<Link
							className="inline-flex items-center gap-2 rounded-full bg-[#f26718] px-5 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800 hover:text-white"
							to="/destinations"
						>
							<span>Voir plus</span>
							<span className="text-lg leading-none">+</span>
						</Link>
					</div>
				</div>
			</section>

			<section className="mx-auto w-[min(1180px,_calc(100%-2rem))] px-4 py-6 text-white lg:px-0 lg:py-10">
				<div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(242,103,24,0.18),rgba(248,157,52,0.1)),rgba(255,255,255,0.05)] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-10 lg:p-12">
					<p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f89d34]">Besoin d&apos;aide ?</p>
					<h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-[1] tracking-[-0.04em] sm:text-4xl lg:text-[clamp(2rem,3vw,2.75rem)]">
						Vous hésitez encore sur la destination idéale ? Nous vous aidons à choisir.
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
						Partagez votre budget, vos dates et le style de voyage souhaité.
						Nous vous orienterons vers l&apos;option la plus adaptée, rapidement et en toute simplicité.
					</p>

					<div className="mt-8 flex justify-center">
						<Link className="inline-flex items-center justify-center rounded-full bg-[#f26718] px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800" to="/contact">
							Nous contacter
						</Link>
					</div>
				</div>
			</section>
		</>
	)
}
