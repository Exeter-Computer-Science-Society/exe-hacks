/** @type {import('tailwindcss').Config} */
// tailwind.config.js
const colors = require('tailwindcss/colors')

module.exports = {
	content: [
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	safelist: [
		{ pattern: /^drop-shadow-.+/ },
		{ pattern: /^bg-.+/,
		  variants: ['hover'],
		},
	],

	theme: {
		extend: {
			dropShadow: {
				gold: '0px 0px 10px #FFD700',
				silver: '0px 0px 10px #C0C0C0',
				bronze: '0px 0px 10px #CD7F32',
				gray: '0px 0px 10px #535354',
			},
			aspectRatio: {
				'3/4': '3 / 4',
			},
            fontFamily: {
                marist: ['var(--font-abc-marist)'],
            },
		},
		colors: {
			...colors,
			// ExeHacks palette, read from app/tokens.css. The HSW* names are kept so
			// older pages (conditions, past events) pick up the theme without being
			// rewritten. New work should prefer the EXH* names.
			EXHbg: "var(--bg)",
			EXHsurface: "var(--surface)",
			EXHsurface2: "var(--field)",
			EXHgreen: "var(--green)",
			EXHpurple: "var(--purple)",
			EXHtext: "var(--ink)",
			HSWprimary: "var(--bg)",
			HSWsecondary: "var(--surface)",
			HSWsecondary2: "var(--field)",
			HSWaccent: "var(--green)",
			HSWtext: "var(--ink)",
			gold: "#FFD700",
			silver: "#C0C0C0",
			bronze: "#CD7F32",
			gray: "#808080",
		},
	},
	plugins: [
		require('daisyui'),
	],
}

