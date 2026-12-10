/**
 * Site-wide constants that change between event cycles.
 */

// Where people are pointed for sponsorship and data questions.
export const CONTACT_EMAIL = "sponsors@exehacks.excs.uk"

// Every Sponsor button opens an email to CONTACT_EMAIL with this subject filled in.
export const SPONSOR_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Sponsoring ExeHacks 2027")}`

// Registration is on Luma. Every Register button (header, homepage intro, the
// closing Ready to build section, footer, /join/, /apply/ while closed) opens
// this page in a new tab. Change the URL here for a new event.
export const REGISTER = {
	href: "https://luma.com/dqcb67mn",
	label: "Register",
	blurb: "Grab your place on the registration page.",
	// The status pill above the homepage title.
	status: "Registration open",
}

// Midnight UK time on the first day (the UK is on GMT in early March). The
// homepage counts down the days to this; the count disappears once it passes.
export const EVENT_START = Date.UTC(2027, 2, 6)

// The ".EXEHACKS 2027" headline at the top of the homepage, drawn for dark
// backgrounds. Width and height are the SVG's own (its viewBox, rounded), so
// the browser knows its shape; CSS sets the width it shows at.
export const HEADLINE = {
	src: "/images/exehacks-2027-headline.svg",
	alt: "ExeHacks 2027",
	width: 1786,
	height: 146,
}
