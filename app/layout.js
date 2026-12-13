import { Hanken_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google"

import "./globals.css"
import "./tokens.css"
import "./exehacks.css"
import { CursorGlow } from "./components/CursorGlow"
import { SiteFooter } from "./components/SiteFooter"
import { SiteHeader } from "./components/SiteHeader"

// Hanken Grotesk for headings, IBM Plex Sans for body copy, JetBrains Mono for
// small labels and code. All three are variable fonts, so no weights are listed.
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-hanken" })
const plex = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", variable: "--font-plex" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" })

const fontVars = [hanken.variable, plex.variable, jetbrains.variable].join(" ")

const siteTitle = "ExeHacks: Exeter's student hackathon"
const siteDescription =
	"ExeHacks is the University of Exeter's yearly student hackathon, 6th – 7th March 2027 at the Innovation Centre, Exeter. Run by the Exeter Computer Science Society (EXCS). Formerly Hack South West."

const ogImage = {
	// v=2 is the ".EXEHACKS 2027" wordmark. The query makes chats refetch the
	// preview instead of keeping the old plain title at this same path.
	url: "/images/og/exehacks-2027.png?v=2",
	width: 1200,
	height: 630,
	alt: "ExeHacks 2027. The University of Exeter's yearly student hackathon, run by the Exeter Computer Science Society. 6th – 7th March 2027, Innovation Centre, Exeter. Open to everyone. exehacks.excs.uk",
}

export const metadata = {
	metadataBase: new URL("https://exehacks.excs.uk"),
	title: siteTitle,
	description: siteDescription,
	openGraph: {
		title: siteTitle,
		description: siteDescription,
		url: "/",
		siteName: "ExeHacks",
		images: [ogImage],
		type: "website",
		locale: "en_GB",
	},
	twitter: {
		card: "summary_large_image",
		title: siteTitle,
		description: siteDescription,
		images: [ogImage],
	},
	icons: {
		icon: [
			{ url: "/favicon/favicon-16.png", sizes: "16x16", type: "image/png" },
			{ url: "/favicon/favicon-32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon/favicon-64.png", sizes: "64x64", type: "image/png" },
		],
		shortcut: "/favicon/favicon-32.png",
		apple: "/favicon/apple-touch-icon.png",
	},
}

export default function RootLayout({ children }) {
	return (
		// data-scroll-behavior lets Next.js turn smooth scrolling off while it changes page,
		// so only jumps within a page (such as /#faq) glide.
		<html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={fontVars}>
			<body>
				<CursorGlow />
				<a className="skip" href="#content">
					Skip to content
				</a>
				<SiteHeader />
				<main id="content" className="site-main">
					{children}
				</main>
				<SiteFooter />
			</body>
		</html>
	)
}
