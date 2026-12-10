import Link from "next/link"

import { HandoverGuide } from "../../components/HandoverGuide"

export const metadata = {
	title: "Organiser handover: ExeHacks",
	robots: { index: false, follow: false },
}

export default function HandoverPage() {
	return (
		<div className="page">
			<div className="sponsor-page">
				<div className="section-head">
					<span className="section-tag">Hackathon Organiser</span>
					<h1 className="h-section">Handover guide</h1>
					<p className="lead">How ExeHacks works, and what the next organiser needs. Only the Hackathon Organiser can open this page.</p>
				</div>
				<HandoverGuide />
				<p className="page-back">
					<Link href="/admin/">Back to signups</Link>
				</p>
			</div>
		</div>
	)
}
