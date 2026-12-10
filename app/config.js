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
}
