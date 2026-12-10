import Link from "next/link"

import { ApplyForm } from "../components/ApplyForm"

export const metadata = {
	title: "Apply to hack: ExeHacks 2027",
	description:
		"Apply for a place at ExeHacks 2027, 6th – 7th March 2027 at the Innovation Centre, Exeter.",
}

export default function ApplyPage() {
	return (
		<div className="page">
			<div className="sponsor-page">
					<div className="section-head">
						<span className="section-tag">ExeHacks 2027 · 6th – 7th March · Exeter</span>
						<h1 className="h-section">Apply to hack</h1>
						<p className="lead">
							6th – 7th March 2027 at the Innovation Centre, Exeter. Run by EXCS. Formerly Hack South West.
						</p>
						<p>Open to anyone aged 18 or over on 6th March 2027. We review applications in waves and email you with a decision.</p>
					</div>

					<ApplyForm />

					<p className="page-back">
						<Link href="/">Back to ExeHacks</Link>
					</p>
			</div>
		</div>
	)
}
