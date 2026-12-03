"use client"

import * as React from "react"
import { useScroll, useSpring, useTransform } from "motion/react"

import { scrollSpring } from "@/lib/motion"

/**
 * 0 → 1 progress through a pinned (sticky) section, with a rest at both ends:
 * nothing moves for the first and last `hold` fraction of the pin, so the section
 * settles before its animation starts and lingers before it unpins. Spring-smoothed.
 *
 * Size the section so the holds are added on top of the travel, e.g. a 300vh pin with
 * hold 1/6 rests 50vh at each end and animates over 200vh.
 */
export function usePinnedProgress(target: React.RefObject<HTMLElement | null>, hold = 0.15) {
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] })
  const held = useTransform(scrollYProgress, [hold, 1 - hold], [0, 1])
  return useSpring(held, scrollSpring)
}
