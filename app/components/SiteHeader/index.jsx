"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { RegistrationButton } from "../RegistrationButton"

/**
 * Homepage sections, in page order. `page` also marks the link as current on
 * that inner page (the Sponsors link stays lit on /sponsor/).
 */
const NAV = [
	{ section: "about", label: "About" },
	{ section: "tracks", label: "Tracks" },
	{ section: "sponsors", label: "Sponsors", page: "/sponsor" },
	{ section: "team", label: "Team" },
	{ section: "faq", label: "FAQ" },
]

/**
 * On the homepage: the last section whose top has reached the line just under
 * the sticky header. A nav jump lands a section exactly there (the page's
 * scroll-padding-top), so a short section such as Tracks lights up when its
 * link is clicked instead of handing over to the next one. At the very bottom
 * of the page the last section on screen wins, in case it cannot scroll that far.
 */
function sectionInView() {
	const root = document.documentElement
	const line = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 24
	const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2
	let current = null
	for (const { section } of NAV) {
		const el = document.getElementById(section)
		if (!el) continue
		const top = el.getBoundingClientRect().top
		if (top <= line || (atBottom && top < window.innerHeight)) current = section
	}
	return current
}

export function SiteHeader() {
	const path = (usePathname() || "/").replace(/\/+$/, "") || "/"
	const isHome = path === "/"
	const [section, setSection] = useState(null)

	useEffect(() => {
		if (!isHome) return undefined
		let frame = 0
		const update = () => {
			frame = 0
			setSection(sectionInView())
		}
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update)
		}
		schedule()
		window.addEventListener("scroll", schedule, { passive: true })
		window.addEventListener("resize", schedule)
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener("scroll", schedule)
			window.removeEventListener("resize", schedule)
		}
	}, [isHome])

	const currentFor = (item) => {
		if (isHome) return section === item.section ? "location" : undefined
		return item.page === path ? "page" : undefined
	}

	return (
		<header className="site-header">
			<nav className="site-nav" aria-label="Main">
				<Link className="brand" href="/" aria-current={isHome ? "page" : undefined}>
					<Image src="/favicon/exehacks-icon.png" alt="" width={30} height={30} priority />
					<span>ExeHacks</span>
				</Link>

				<div className="nav-links">
					{NAV.map((item) => (
						<Link key={item.section} href={`/#${item.section}`} aria-current={currentFor(item)}>
							{item.label}
						</Link>
					))}
				</div>

				<RegistrationButton className="btn btn-primary btn-sm nav-register" />
			</nav>
		</header>
	)
}
