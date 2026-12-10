"use client"

import { useSyncExternalStore } from "react"

import { EVENT_START } from "../../config"

const DAY = 24 * 60 * 60 * 1000

// Re-reads the clock once an hour, so a tab left open rolls over to the next day.
function subscribe(onChange) {
	const id = setInterval(onChange, 60 * 60 * 1000)
	return () => clearInterval(id)
}

const daysLeft = () => Math.ceil((EVENT_START - Date.now()) / DAY)

/**
 * "N days to go" until EVENT_START (app/config.js). The page is a static export,
 * so the server snapshot is null and the count only appears in the browser.
 * Renders nothing once the event has started.
 */
export function DaysToGo({ className }) {
	const days = useSyncExternalStore(subscribe, daysLeft, () => null)
	if (days === null || days < 1) return null
	return <span className={className}>{days === 1 ? "1 day to go" : `${days} days to go`}</span>
}
