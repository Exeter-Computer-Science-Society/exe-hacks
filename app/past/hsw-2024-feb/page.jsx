import Image from "next/image"

import { RegistrationButton } from "../../components/RegistrationButton"

export const metadata = {
	title: "Hack South West, February 2024: ExeHacks archive",
	description:
		"The February 2024 edition of Hack South West: 128 tickets, 13 products built, and attendees from five cities across the South West.",
}

const stats = [
	{ num: "128", lab: "Tickets sold" },
	{ num: "56%", lab: "First-timers" },
	{ num: "13", lab: "Products built" },
	{ num: "5", lab: "Cities represented" },
]

const photos = [
	{ src: "/images/everyone.JPEG", alt: "The room during the 2024 hackathon" },
	{ src: "/images/introduction.jpg", alt: "The opening talk" },
	{ src: "/images/presentation.JPEG", alt: "A team presenting to the judges" },
	{ src: "/images/organisers.JPEG", alt: "The 2024 organising team" },
	{ src: "/images/pizza.JPEG", alt: "Food at the 2024 hackathon" },
]

// Podium order is second, first, third so the winner sits in the middle.
const winners = [
	{ cls: "second", rank: "2nd place", team: "BathX", project: "pool" },
	{ cls: "first", rank: "1st place", team: "Headge Hackers", project: "LendEase" },
	{ cls: "third", rank: "3rd place", team: "Asians ++", project: "Asians ++ Training" },
]

export default function PastHackathon() {
	return (
		<div className="page">
			<div className="section-head">
				<span className="section-tag">Archive · February 2024</span>
				<h1 className="h-section">Hack South West, 2024</h1>
				<p className="lead">
					The February 2024 edition, back when the event still carried the old name. Attendees came from Exeter, Bristol,
					Plymouth, Bournemouth and Cardiff.
				</p>
			</div>

			<div className="stat-grid">
				{stats.map((s) => (
					<div className="stat" key={s.lab}>
						<div className="num">{s.num}</div>
						<div className="lab">{s.lab}</div>
					</div>
				))}
			</div>
			<p className="small-print stat-note">70% male, 23% female, the rest undisclosed.</p>

			<section className="panel" aria-labelledby="photos-title">
				<h2 id="photos-title" className="h-section">
					Photos
				</h2>
				<div className="gallery">
					{photos.map((p) => (
						<div className="ph" key={p.src}>
							<Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 220px" />
						</div>
					))}
					<a
						className="ph ph-more"
						href="https://onedrive.live.com/?authkey=%21AGQXRe896Z0mers&id=DF91CDD1C74AC0FB%2110730&cid=DF91CDD1C74AC0FB"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span>View more ↗</span>
					</a>
				</div>
			</section>

			<section className="panel" aria-labelledby="winners-title">
				<h2 id="winners-title" className="h-section">
					Winners
				</h2>
				<p className="lead">Every podium team went home with Raspberry Pi Zeros.</p>
				<div className="podium">
					{winners.map((w) => (
						<div className={`pcol ${w.cls}`} key={w.cls}>
							<div className="rank">{w.rank}</div>
							<div className="amt">{w.team}</div>
							<div className="perk">{w.project}</div>
						</div>
					))}
				</div>
			</section>

			<section className="panel panel-cta" aria-labelledby="past-sponsor-title">
				<h2 id="past-sponsor-title" className="group-label">
					Sponsored by
				</h2>
				<a className="past-sponsor" href="https://excs.uk" target="_blank" rel="noopener noreferrer">
					<Image src="/images/sponsors/excs.svg" width={500} height={500} alt="Exeter Computer Science Society" />
				</a>
				<div className="actions">
					<RegistrationButton />
				</div>
			</section>
		</div>
	)
}
