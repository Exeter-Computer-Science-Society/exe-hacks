import Link from "next/link"

import { REGISTER } from "../../config"

const external = /^https?:\/\//i.test(REGISTER.href)

/** The public call to action. It follows REGISTER in app/config.js. */
export function RegistrationButton({ label = REGISTER.label, className = "btn btn-primary", ...rest }) {
	if (!external) {
		return (
			<Link href={REGISTER.href} className={className} {...rest}>
				{label}
			</Link>
		)
	}
	return (
		<a href={REGISTER.href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
			{label}
		</a>
	)
}
