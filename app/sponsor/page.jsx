import Link from "next/link"

import { CurrentSponsors } from "../components/CurrentSponsors"

export const metadata = {
	title: "Sponsor ExeHacks: Exeter's student hackathon",
	description:
		"Sponsor ExeHacks 2027, 6th – 7th March at the Innovation Centre, Exeter. Email sponsors@exehacks.excs.uk.",
}

// Kept so links that were shared to /sponsor/ still land somewhere useful.
// The buttons on it, like every Sponsor button on the site, open an email.
export default function SponsorPage() {
	return (
		<div className="page">
			<div className="section-head">
				<span className="section-tag">Partner with us</span>
				<h1 className="h-section">Sponsor ExeHacks</h1>
				<p className="lead">
					ExeHacks is 6th – 7th March 2027 at the Innovation Centre, Exeter. Email us to talk about sponsoring.
				</p>
			</div>

			<section className="page-section" aria-labelledby="sponsors-now">
				<h2 id="sponsors-now" className="h-section">
					2027 sponsors
				</h2>
				<CurrentSponsors />
			</section>

			<p className="page-back">
				<Link href="/#sponsors">Past sponsors and partners</Link>
			</p>
		</div>
	)
}
