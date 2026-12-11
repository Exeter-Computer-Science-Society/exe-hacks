import { CurrentSponsors } from "../../CurrentSponsors"
import SponsorCard from "./Card"

/** Organisations that backed the event when it ran as Hack South West. */
const PAST = [
	{ name: "Liminal", image: "/images/sponsors/liminal-logo.webp", site: "https://www.becomeliminal.com", level: "gold" },
	{ name: "NVIDIA", image: "/images/sponsors/nvidia-mark.png", site: "https://www.nvidia.com/", level: "silver" },
	{ name: "Superteam Exeter", image: "/images/sponsors/superteamexeter-mark.png", site: "https://superteam.fun/", level: "silver" },
	{ name: "Solana", image: "/images/sponsors/solana.png", site: "https://www.solana.com/", level: "bronze" },
	{ name: "Exeter CS Department", image: "/images/sponsors/exeter.png", site: "https://computerscience.exeter.ac.uk/", level: "bronze" },
	{ name: "Tenzing", image: "/images/sponsors/tenzing-mark.png", site: "https://tenzingnaturalenergy.com/", level: "bronze" },
	{ name: "Encode Club", image: "/images/sponsors/encode-mark.png", site: "https://www.encodeclub.com/", level: "partner" },
	{ name: "Hackathons UK", image: "/images/sponsors/hackathonsUk.png", site: "https://www.hackathons.org.uk/", level: "partner" },
]
// Also in public/images/sponsors/ but not listed: Root Me Pro, Hacking Hub, Cyber Security Society, Checkout.com.

/** The homepage Sponsors section. */
export function SponsorsSection({ titleId }) {
	return (
		<>
			<h2 id={titleId} className="h-section">
				Sponsors
			</h2>
			<CurrentSponsors />

			<h3 className="group-label">Past sponsors and partners</h3>
			<p className="small-print">These organisations backed the event when it ran as Hack South West.</p>
			<div className="sponsor-grid">
				{PAST.map((sponsor) => (
					<SponsorCard
						key={sponsor.name}
						sName={sponsor.name}
						sSite={sponsor.site}
						sImage={sponsor.image}
						sLevel={sponsor.level}
					/>
				))}
			</div>
		</>
	)
}
