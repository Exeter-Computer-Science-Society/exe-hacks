import { PreRegisterView } from "../components/PreRegisterView"

export const metadata = {
	title: "Pre-register: ExeHacks 2027",
	description:
		"Pre-register for ExeHacks 2027. Applications open soon, and we'll email you when they do. 6th – 7th March 2027 at the Innovation Centre, Exeter.",
}

// Kept so older links to /interested/ still show the form. The Worker redirects
// this path to /pre-register/ when it handles the request.
export default function InterestedPage() {
	return <PreRegisterView />
}
