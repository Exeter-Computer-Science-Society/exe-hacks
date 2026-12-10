/**
 * Confirmed ExeHacks 2027 sponsors, shown on the homepage and /sponsor.
 *
 * When the list is empty, both pages show a "Sponsors coming soon" card.
 * Either way, the "Become a sponsor" action stays on the page.
 *
 * To add a sponsor logo:
 *   1. Drop the file in public/sponsors/ (SVG, PNG, or WebP; landscape or
 *      square works best). Do not put files under public/images/sponsors/.
 *      That folder is for past Hack South West logos.
 *   2. Append an object to SPONSORS:
 *        {
 *          name: "Example Ltd",
 *          logo: "/sponsors/example.svg",
 *          url: "https://example.com",
 *          tier: "gold",
 *        }
 *      `tier` is one of: "title", "gold", "silver", "bronze", "sponsor",
 *      "partner". Logos stay in array order and are grouped by that list.
 *      "sponsor" sits under the Sponsors heading. "partner" gets its own
 *      Partners heading. Cash tiers get a small label.
 *      Optional `note` is one short line under the name (what they are giving).
 *      Do not set a plate or a coloured background behind the logo. A box
 *      behind the mark looks pasted on. White lockups sit on the card.
 *      Optional `width` and `height` are the logo's intrinsic pixel size, so
 *      the lockup keeps its aspect ratio. Defaults are 240 by 120.
 *   3. Commit the image and this file.
 *
 * Do not add a logo until the partnership is confirmed.
 *
 * ElevenLabs is a sponsor (credits for every participant, plus prizes),
 * not a community partner. The SVG is the official white lockup from
 * https://elevenlabs.io/brand ("ElevenLabs Logo white (SVG)"), unmodified.
 *
 * The Hack Collective is a community partner. The SVG is the official white
 * lockup from https://hackcollective.uk/brand/lockup-white.svg, unmodified.
 */
export const SPONSOR_TIERS = ["title", "gold", "silver", "bronze", "sponsor", "partner"]

/** Shown above a tier group. Sponsors use the section heading, so they have none. */
export const TIER_LABEL = {
	title: "Title",
	gold: "Gold",
	silver: "Silver",
	bronze: "Bronze",
	sponsor: null,
	partner: "Partners",
}

export const SPONSORS = [
	{
		name: "ElevenLabs",
		logo: "/sponsors/elevenlabs.svg",
		url: "https://elevenlabs.io",
		tier: "sponsor",
		note: "Credits for every participant, plus prizes.",
		width: 694,
		height: 90,
	},
	{
		name: "The Hack Collective",
		logo: "/sponsors/the-hack-collective.svg",
		url: "https://hackcollective.uk/",
		tier: "partner",
		width: 1161,
		height: 256,
	},
]
