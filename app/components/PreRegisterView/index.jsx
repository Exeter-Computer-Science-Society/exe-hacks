import Link from "next/link"

import { InterestForm } from "../InterestForm"

export function PreRegisterView() {
	return (
		<div className="page">
			<div className="sponsor-page">
				<div className="section-head">
					<span className="section-tag">ExeHacks 2027 · 6th – 7th March · Exeter</span>
					<h1 className="h-section">Pre-register</h1>
					<p className="lead">
						Pre-registration is open. Applications open soon. Leave your details and we&apos;ll email you when you can apply.
					</p>
					<p>
						ExeHacks 2027 is a free 24-hour student hackathon at the University of Exeter, on 6th – 7th March 2027 at the
						Innovation Centre.
					</p>
				</div>

				<InterestForm />

				<p className="page-back">
					<Link href="/">Back to ExeHacks</Link>
				</p>
			</div>
		</div>
	)
}
