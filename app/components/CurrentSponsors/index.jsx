import Image from "next/image"

import { CONTACT_EMAIL, SPONSOR_MAILTO } from "../../config"
import { SPONSORS, SPONSOR_TIERS } from "../../sponsors"

function groupedSponsors() {
	const known = new Map(SPONSOR_TIERS.map((tier) => [tier, []]))
	const rest = []
	for (const sponsor of SPONSORS) {
		const tier = typeof sponsor.tier === "string" ? sponsor.tier.toLowerCase() : ""
		if (known.has(tier)) known.get(tier).push(sponsor)
		else rest.push(sponsor)
	}
	const groups = SPONSOR_TIERS.filter((tier) => known.get(tier).length).map((tier) => ({
		tier,
		sponsors: known.get(tier),
	}))
	if (rest.length) groups.push({ tier: null, sponsors: rest })
	return groups
}

function SponsorLogoCard({ sponsor }) {
	const plateClass = sponsor.plate === "dark" ? "sponsor-logo-plate sponsor-logo-plate-dark" : "sponsor-logo-plate"
	const media = sponsor.logo ? (
		<span className={plateClass}>
			<Image
				src={sponsor.logo}
				alt=""
				width={sponsor.width ?? 240}
				height={sponsor.height ?? 120}
				className="sponsor-logo-img"
			/>
		</span>
	) : (
		<span className="sponsor-logo-fallback">{sponsor.name}</span>
	)

	const body = (
		<>
			{media}
			{/* The tier is the heading above each group, so the card leaves it out. */}
			<span className="sponsor-logo-name">{sponsor.name}</span>
			{sponsor.note ? <span className="sponsor-logo-note">{sponsor.note}</span> : null}
		</>
	)

	if (sponsor.url) {
		return (
			<a className="sponsor-logo-card" href={sponsor.url} target="_blank" rel="noopener noreferrer">
				{body}
			</a>
		)
	}

	return <div className="sponsor-logo-card">{body}</div>
}

function SponsorCta() {
	return (
		<div className="sponsor-cta">
			<p>Interested in sponsoring ExeHacks 2027? We would love to talk.</p>
			<div className="actions">
				<a className="btn btn-primary" href={SPONSOR_MAILTO}>
					Become a sponsor
				</a>
				<a className="sponsor-cta-mail" href={SPONSOR_MAILTO}>
					{CONTACT_EMAIL}
				</a>
			</div>
		</div>
	)
}

/** This year's sponsors, grouped by tier, then the "Become a sponsor" email button. */
export function CurrentSponsors() {
	if (SPONSORS.length === 0) {
		return (
			<div className="sponsor-empty">
				<p className="kicker">TBA</p>
				<h3>Sponsors coming soon.</h3>
				<p>Partners for the 6th – 7th March weekend will show up here as they come on board.</p>
				<SponsorCta />
			</div>
		)
	}

	return (
		<>
			<div className="sponsors-by-tier">
				{groupedSponsors().map((group) => (
					<div key={group.tier ?? "other"} className="sponsors-tier">
						{group.tier ? <h3 className="sponsors-tier-label">{group.tier}</h3> : null}
						<div className="sponsors-grid">
							{group.sponsors.map((sponsor) => (
								<SponsorLogoCard key={sponsor.name} sponsor={sponsor} />
							))}
						</div>
					</div>
				))}
			</div>
			<SponsorCta />
		</>
	)
}
