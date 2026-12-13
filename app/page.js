import Image from "next/image"
import Link from "next/link"

import { DaysToGo } from "./components/DaysToGo"
import { SponsorsSection } from "./components/General/Sponsor"
import { Question } from "./components/Question"
import { RegistrationButton } from "./components/RegistrationButton"
import { Profile } from "./components/Team/Profiles"
import { CONTACT_EMAIL, HEADLINE, REGISTER, SPONSOR_MAILTO } from "./config"

const FACTS = [
	{ label: "When", value: "6th – 7th March 2027", detail: "Saturday and Sunday" },
	{ label: "Where", value: "Innovation Centre", detail: "Rennes Dr, Exeter EX4 4RN" },
	{ label: "Who", value: "Open to everyone", detail: "No coding experience needed" },
]

const QUESTIONS = [
	{
		id: 2,
		question: "What is a hackathon?",
		answer: "A weekend where people get together and build something. You learn, you meet people, and you leave with a project.",
	},
	{
		id: 15,
		question: "When and where is ExeHacks?",
		answer: "6th – 7th March 2027 at the Innovation Centre, Exeter.",
	},
	{
		id: 13,
		question: "Who runs ExeHacks?",
		answer: "The Exeter Computer Science Society (EXCS). The event used to be called Hack South West. Same society, same venue.",
	},
	{
		id: 4,
		question: "Who can attend?",
		answer: "Anyone aged 18 or over on 6th March 2027. You do not need to study computer science.",
	},
	{
		id: 17,
		question: "How do I sign up?",
		answer: (
			<>
				Pre-registration is open, and applications open soon. <Link href="/pre-register/">Pre-register</Link> and we&apos;ll
				email you when you can apply.
			</>
		),
	},
	{
		id: 7,
		question: "Do I need to be able to code?",
		answer: "No. First-timers are welcome.",
	},
	{
		id: 9,
		question: "What should I bring?",
		answer: "A laptop and a charger.",
	},
	{
		id: 16,
		question: "Will there be food?",
		answer: "Yes, we'll provide food at the venue. The application form asks about dietary requirements, so tell us there when you apply.",
	},
	{
		id: 14,
		question: "How do I sponsor ExeHacks?",
		answer: `Email ${CONTACT_EMAIL}.`,
	},
]

const CORE_TEAM = [
	{ name: "Kazybek Khairulla", position: "Hackathon Director", course: "Computer Science, 3rd year", image: "/team/kazybek.webp" },
	{ name: "Emre Acarsoy", position: "Tech Lead", course: "Computer Science, 3rd year", image: "/team/emre.jpg" },
	{ name: "Keira Heffernan", position: "Logistics Lead", course: "Computer Science, 2nd year" },
	{ name: "Rose Burston", position: "Volunteer Coordinator", course: "Computer Science, 3rd year" },
	{ name: "Sam Carpenter", position: "Treasurer", course: "Computer Science, 3rd year" },
	{ name: "Sholto Coulter", course: "Computer Science, 2nd year" },
]

const ADVISORS = [{ name: "Wiktor Wiejak", position: "Advisor, creator of HackSouthWest", image: "/team/wiktor.webp" }]

const ABOUT_PHOTOS = [
	{ src: "/images/everyone.JPEG", alt: "The room during a previous hackathon" },
	{ src: "/images/presentation.JPEG", alt: "A team presenting at a previous hackathon" },
]

export default function Home() {
	return (
		<>
			<section className="intro" aria-labelledby="hero-title">
				<div className="intro-floor" aria-hidden="true" />

				<div className="intro-main">
					<p className="intro-status">
						<span>{REGISTER.status}</span>
						<DaysToGo className="intro-status-days" />
					</p>
					<h1 id="hero-title" className="intro-title">
						<Image src={HEADLINE.src} alt={HEADLINE.alt} width={HEADLINE.width} height={HEADLINE.height} priority />
					</h1>
					<p className="intro-lead">
						The University of Exeter&apos;s yearly student hackathon, run by the{" "}
						<strong>Exeter Computer Science Society</strong>.
					</p>
					<RegistrationButton className="btn btn-primary btn-hero" />
					<p className="intro-aside">Applications open soon.</p>
					<p className="intro-aside">
						Want to sponsor? <a href={SPONSOR_MAILTO}>Email us</a>
					</p>
				</div>

				<dl className="facts">
					{FACTS.map((fact) => (
						<div key={fact.label}>
							<dt>{fact.label}</dt>
							<dd>
								{fact.value}
								<span>{fact.detail}</span>
							</dd>
						</div>
					))}
				</dl>
			</section>

			<section id="about" className="panel" aria-labelledby="about-title">
				<div className="split">
					<div className="flow">
						<h2 id="about-title" className="h-section">
							About
						</h2>
						<p>
							ExeHacks is the University of Exeter&apos;s student hackathon, run by the Exeter Computer Science Society
							(EXCS). You spend a weekend building something with other people, learn as you go, and leave with a project.
						</p>
						<p>It used to be called Hack South West. Same society, same venue.</p>
						<p>
							<Link className="more-link" href="/past/hsw-2024-feb/">
								See the 2024 edition →
							</Link>
						</p>
					</div>
					<div className="photo-pair">
						{ABOUT_PHOTOS.map((photo) => (
							<figure className="photo" key={photo.src}>
								<Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 46vw, 260px" />
							</figure>
						))}
					</div>
				</div>
			</section>

			<section id="tracks" className="panel" aria-labelledby="tracks-title">
				<h2 id="tracks-title" className="h-section">
					Tracks and schedule
				</h2>
				<p className="lead">
					Tracks will be announced soon: likely sponsor tracks, plus an overall prize. The schedule for the weekend is
					coming soon too.
				</p>
			</section>

			<section id="sponsors" className="panel" aria-labelledby="sponsors-title">
				<SponsorsSection titleId="sponsors-title" />
			</section>

			<section id="team" className="panel" aria-labelledby="team-title">
				<h2 id="team-title" className="h-section">
					Team
				</h2>
				<h3 className="group-label">Core team</h3>
				<div className="team-grid">
					{CORE_TEAM.map((person) => (
						<Profile key={person.name} {...person} />
					))}
				</div>
				<h3 className="group-label">Advisor</h3>
				<div className="team-grid">
					{ADVISORS.map((person) => (
						<Profile key={person.name} {...person} />
					))}
				</div>
			</section>

			<section id="faq" className="panel" aria-labelledby="faq-title">
				<div className="split split-faq">
					<div className="flow">
						<h2 id="faq-title" className="h-section">
							FAQ
						</h2>
						<p className="lead">
							Something missing? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
						</p>
						<ul className="side-links">
							<li>
								<Link href="/past/hsw-2024-feb/">Past events</Link>
							</li>
							<li>
								<Link href="/conditions/terms/">Terms and conditions</Link>
							</li>
							<li>
								<Link href="/conditions/intellectual/">Intellectual property</Link>
							</li>
						</ul>
					</div>
					<div className="faq-list">
						{QUESTIONS.map((question) => (
							<Question key={question.id} info={question} />
						))}
					</div>
				</div>
			</section>

			<section id="register" className="panel panel-cta panel-launch" aria-labelledby="register-title">
				<h2 id="register-title" className="h-section">
					Ready to build?
				</h2>
				<p className="lead">6th – 7th March 2027 at the Innovation Centre, Exeter. {REGISTER.blurb}</p>
				<div className="actions">
					<RegistrationButton className="btn btn-primary btn-hero" />
				</div>
			</section>
		</>
	)
}
