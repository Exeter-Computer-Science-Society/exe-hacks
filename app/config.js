/**
 * Site-wide constants that change between event cycles.
 */

// Where people are pointed for sponsorship and data questions.
export const CONTACT_EMAIL = "sponsors@exehacks.excs.uk"

// Every Sponsor button opens an email to CONTACT_EMAIL with this subject filled in.
export const SPONSOR_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Sponsoring ExeHacks 2027")}`

// Pre-registration, while hacker applications are closed. Every Pre-register
// button (header, homepage intro, the closing section, footer, /join/, and
// /apply/ while closed) links here. /interested/ redirects to the same page.
// Point this at the application form once APPLICATIONS_OPEN is true.
export const REGISTER = {
	href: "/pre-register/",
	label: "Pre-register",
	blurb: "Pre-registration is open. Applications open soon.",
	// The status pill above the homepage title.
	status: "Pre-registration open",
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
