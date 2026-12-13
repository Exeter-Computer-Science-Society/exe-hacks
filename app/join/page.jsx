import Link from "next/link"

import { RegistrationButton } from "../components/RegistrationButton"

export const metadata = {
	title: "Core team applications are closed: ExeHacks 2027",
	description:
		"Applications to the ExeHacks 2027 core team are now closed. If you already applied, we'll be in touch.",
}

export default function JoinPage() {
	return (
		<div className="page">
			<div className="sponsor-page">
					<div className="section-head">
						<span className="section-tag">ExeHacks 2027 · 6th – 7th March · Exeter</span>
						<h1 className="h-section">Applications are now closed</h1>
						<p className="lead">
							Thanks for wanting to help run ExeHacks 2027. We&apos;re no longer taking new applications for the core team.
						</p>
					</div>

					<div className="sponsor-form sent" role="status">
						<p className="mono sponsor-form-kicker">Applications are now closed</p>
						<p>
							If you already applied, we&apos;ll be in touch about next steps. Want to come and hack? Pre-registration is
							open, and applications open soon.
						</p>
						<div className="sponsor-form-actions">
							<RegistrationButton />
						</div>
					</div>

					<p className="page-back">
						<Link href="/">Back to ExeHacks</Link>
					</p>
			</div>
		</div>
	)
}
