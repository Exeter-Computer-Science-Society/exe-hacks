/**
 * The interest values of the old sponsor enquiry form. The admin filter for the
 * sponsor_enquiries table reads them. The CHECK constraint in
 * migrations/0005_sponsor_enquiries.sql lists the same values.
 */

export const SPONSOR_INTERESTS = [
	{ value: "track", label: "Named prize track" },
	{ value: "workshop", label: "Workshop or talk" },
	{ value: "booth", label: "Booth on the weekend" },
	{ value: "judging", label: "Judging seat" },
	{ value: "general", label: "General, not sure yet" },
]
