import Image from "next/image"
import Link from "next/link"

import { CONTACT_EMAIL, REGISTER, SPONSOR_MAILTO } from "../../config"

const GROUPS = [
	{
		title: "Get involved",
		links: [
			{ href: REGISTER.href, label: REGISTER.label, external: true },
			{ href: SPONSOR_MAILTO, label: "Sponsor ExeHacks", plain: true },
			{ href: "/feedback/", label: "Feedback" },
			{ href: "/past/hsw-2024-feb/", label: "Past events" },
		],
	},
	{
		title: "Documents",
		links: [
			{ href: "/conditions/", label: "All documents" },
			{ href: "/conditions/terms/", label: "Terms and conditions" },
			{ href: "/conditions/intellectual/", label: "Intellectual property" },
		],
	},
	{
		title: "Contact",
		links: [
			{ href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL, plain: true },
			{ href: "https://www.linkedin.com/company/hack-south-west/", label: "LinkedIn", external: true },
		],
	},
]

function FooterLink({ link }) {
	if (link.external) {
		return (
			<a href={link.href} target="_blank" rel="noopener noreferrer">
				{link.label}
			</a>
		)
	}
	if (link.plain) return <a href={link.href}>{link.label}</a>
	return <Link href={link.href}>{link.label}</Link>
}

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div className="footer-inner">
				<div className="footer-brand">
					<Link className="brand" href="/">
						<Image src="/favicon/exehacks-icon.png" alt="" width={26} height={26} />
						<span>ExeHacks</span>
					</Link>
					<p>
						Exeter&apos;s student hackathon, run by the{" "}
						<a href="https://excs.uk/" target="_blank" rel="noopener noreferrer">
							Exeter Computer Science Society
						</a>
						. Formerly Hack South West.
					</p>
				</div>

				{GROUPS.map((group) => (
					<nav className="footer-col" key={group.title} aria-label={group.title}>
						<h2>{group.title}</h2>
						<ul>
							{group.links.map((link) => (
								<li key={link.label}>
									<FooterLink link={link} />
								</li>
							))}
						</ul>
					</nav>
				))}
			</div>
			<p className="footer-bottom">© {new Date().getFullYear()} ExeHacks · Exeter Computer Science Society</p>
		</footer>
	)
}
