import { REGISTER } from "../../config"

/** The only public call to action. It opens the Luma registration page (REGISTER in app/config.js) in a new tab. */
export function RegistrationButton({ label = REGISTER.label, className = "btn btn-primary", ...rest }) {
	return (
		<a href={REGISTER.href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
			{label}
		</a>
	)
}
