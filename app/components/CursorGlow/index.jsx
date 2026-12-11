"use client"

import { useEffect, useRef } from "react"

const FINE_POINTER = "(hover: hover) and (pointer: fine)"
const REDUCE_MOTION = "(prefers-reduced-motion: reduce)"
const FORCED_COLORS = "(forced-colors: active)"

// Fraction of the remaining distance closed each frame. High enough that the
// light stays with the cursor; the frame step is what keeps the motion smooth.
const FOLLOW = 0.55

/**
 * A soft light that follows the cursor behind the page, in the same spirit as
 * the orb on leedshack.com. Nothing is mounted for touch, reduced motion, or
 * forced colours, and the element never takes clicks.
 */
export function CursorGlow() {
	const spot = useRef(null)

	useEffect(() => {
		const el = spot.current
		if (!el) return undefined

		const fine = window.matchMedia(FINE_POINTER)
		const reduce = window.matchMedia(REDUCE_MOTION)
		const forced = window.matchMedia(FORCED_COLORS)

		let frame = 0
		let tx = 0
		let ty = 0
		let x = 0
		let y = 0
		let placed = false

		const enabled = () => fine.matches && !reduce.matches && !forced.matches

		const stop = () => {
			cancelAnimationFrame(frame)
			frame = 0
			placed = false
			el.classList.remove("is-live")
		}

		const tick = () => {
			x += (tx - x) * FOLLOW
			y += (ty - y) * FOLLOW
			el.style.transform = `translate3d(${x}px, ${y}px, 0) translate3d(-50%, -50%, 0)`
			if (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4) {
				frame = requestAnimationFrame(tick)
			} else {
				el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate3d(-50%, -50%, 0)`
				frame = 0
			}
		}

		const onMove = (event) => {
			if (!enabled() || event.pointerType === "touch") return
			tx = event.clientX
			ty = event.clientY
			if (!placed) {
				x = tx
				y = ty
				placed = true
				el.classList.add("is-live")
			}
			if (!frame) frame = requestAnimationFrame(tick)
		}

		// Leaving the window (or a frame that takes the pointer) hides the light
		// so it does not sit on the last point until the pointer comes back.
		const onLeave = (event) => {
			if (!event.relatedTarget) stop()
		}

		const onChange = () => {
			if (!enabled()) stop()
		}

		fine.addEventListener("change", onChange)
		reduce.addEventListener("change", onChange)
		forced.addEventListener("change", onChange)
		window.addEventListener("pointermove", onMove, { passive: true })
		document.documentElement.addEventListener("pointerout", onLeave)

		return () => {
			stop()
			fine.removeEventListener("change", onChange)
			reduce.removeEventListener("change", onChange)
			forced.removeEventListener("change", onChange)
			window.removeEventListener("pointermove", onMove)
			document.documentElement.removeEventListener("pointerout", onLeave)
		}
	}, [])

	return (
		<div className="cursor-glow" aria-hidden="true">
			<div ref={spot} className="cursor-glow-orb" />
		</div>
	)
}
