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
 *      `tier` is one of: "title", "gold", "silver", "bronze", "partner".
 *      It is shown as a small label under the logo. Logos stay in array order
 *      and are grouped by that tier list.
 *      Optional `note` is one short line under the tier (what they are giving).
 *      Optional `plate: "dark"` puts the logo on a near-black plate. Use it
 *      for an official lockup drawn in white. Do not recolour the file.
 *      Optional `width` and `height` are the logo's intrinsic pixel size, so
 *      the lockup keeps its aspect ratio. Defaults are 240 by 120.
 *   3. Commit the image and this file.
 *
 * Do not add a logo until the partnership is confirmed.
 *
 * ElevenLabs is an in-kind partner (credits for every participant, plus
 * prizes). The SVG is the official white lockup from
 * https://elevenlabs.io/brand ("ElevenLabs Logo white (SVG)"), unmodified.
 *
 * The Hack Collective is a community partner, not a cash sponsor. The SVG is
 * the official white lockup from
 * https://hackcollective.uk/brand/lockup-white.svg, unmodified.
 */
export const SPONSOR_TIERS = ["title", "gold", "silver", "bronze", "partner"]

export const SPONSORS = [
	{
		name: "ElevenLabs",
		logo: "/sponsors/elevenlabs.svg",
		url: "https://elevenlabs.io",
		tier: "partner",
		note: "Credits for every participant, plus prizes.",
		plate: "dark",
		width: 694,
		height: 90,
	},
	{
		name: "The Hack Collective",
		logo: "/sponsors/the-hack-collective.svg",
		url: "https://hackcollective.uk/",
		tier: "partner",
		plate: "dark",
		width: 1161,
		height: 256,
	},
]
