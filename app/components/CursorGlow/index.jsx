"use client"

import { useEffect, useRef } from "react"

const FINE_POINTER = "(hover: hover) and (pointer: fine)"
const REDUCE_MOTION = "(prefers-reduced-motion: reduce)"

// How much of the remaining distance to close each frame. High enough that the
// light stays with the cursor, low enough that it eases instead of snapping.
const FOLLOW = 0.32

/**
 * A soft green light that follows the cursor, behind the page.
 * Hidden for touch input and for visitors who prefer reduced motion.
 */
export function CursorGlow() {
	const spot = useRef(null)

	useEffect(() => {
		const el = spot.current
		if (!el) return undefined

		const fine = window.matchMedia(FINE_POINTER)
		const reduce = window.matchMedia(REDUCE_MOTION)
		let frame = 0
		let tx = 0
		let ty = 0
		let x = 0
		let y = 0
		let placed = false

		const enabled = () => fine.matches && !reduce.matches

		const stop = () => {
			cancelAnimationFrame(frame)
			frame = 0
			placed = false
			el.classList.remove("is-live")
		}

		const tick = () => {
			x += (tx - x) * FOLLOW
			y += (ty - y) * FOLLOW
			el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
			if (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4) {
				frame = requestAnimationFrame(tick)
			} else {
				el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`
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

		const onChange = () => {
			if (!enabled()) stop()
		}

		fine.addEventListener("change", onChange)
		reduce.addEventListener("change", onChange)
		window.addEventListener("pointermove", onMove, { passive: true })

		return () => {
			stop()
			fine.removeEventListener("change", onChange)
			reduce.removeEventListener("change", onChange)
			window.removeEventListener("pointermove", onMove)
		}
	}, [])

	return <div ref={spot} className="cursor-glow" aria-hidden="true" />
}
