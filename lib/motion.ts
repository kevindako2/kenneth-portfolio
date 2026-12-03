import type { Transition, Variants } from "motion/react"
import { ease, spring } from "@animate-ui/react/utils/motion"

/*
 * Portfolio motion presets. Built on Animate UI's tokens so custom sections
 * feel like the same system as the library components. See DESIGN_SYSTEM.md.
 */

export { ease, spring }

export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.7,
  reveal: 0.9,
} as const

/** Smooths scroll-linked values so they trail the wheel slightly instead of stepping with it. */
export const scrollSpring = { stiffness: 140, damping: 30, mass: 0.4, restDelta: 0.001 } as const

export const reveal: Transition = { duration: duration.slow, ease: ease.out }

/** Section entrance: fade + rise + unblur. Pair with `whileInView`. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: reveal },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: reveal },
}

/** Parent that staggers `fadeUp` / `fadeIn` children. */
export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

/** Default viewport config for scroll-triggered reveals. */
export const inView = { once: true, amount: 0.3 } as const
