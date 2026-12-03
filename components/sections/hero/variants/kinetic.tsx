"use client"

import * as React from "react"
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"

import { LiveDot } from "@/components/common/live-dot"
import { ease, fadeUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { HeroCtas, RoleRotator, ScrollCue, type HeroProps } from "../shared"

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

/** Two giant name bands drifting in opposite directions; scroll speed boosts and flips them. */
export function KineticHero({ copy }: HeroProps) {
  return (
    <section className="relative flex min-h-svh flex-col justify-center gap-10 overflow-hidden pt-28 pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
      <h1 className="sr-only">Anderson Fachina</h1>

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 font-mono text-xs text-muted-foreground"
        >
          <LiveDot />
          {copy.available}
        </motion.p>
      </div>

      <div aria-hidden className="relative flex flex-col gap-2 select-none">
        <VelocityBand text="Anderson" baseVelocity={-2.5} from="-15%" />
        <VelocityBand text="Fachina" baseVelocity={2.5} from="15%" outline />
      </div>

      <motion.div
        variants={staggerContainer(0.1, 0.6)}
        initial="hidden"
        animate="visible"
        className="relative mx-auto grid w-full max-w-6xl items-end gap-8 px-6 md:grid-cols-[1fr_auto] md:px-8"
      >
        <div>
          <motion.div variants={fadeUp} className="text-2xl font-medium md:text-3xl">
            <RoleRotator roles={copy.roles} />
          </motion.div>
          <motion.p variants={fadeUp} className="mt-3 max-w-md text-muted-foreground">
            {copy.tagline}
          </motion.p>
        </div>
        <motion.div variants={fadeUp}>
          <HeroCtas copy={copy} />
        </motion.div>
      </motion.div>

      <ScrollCue label={copy.scroll} className="absolute right-8 bottom-8 hidden md:flex" />
    </section>
  )
}

function VelocityBand({
  text,
  baseVelocity,
  from,
  outline = false,
}: {
  text: string
  baseVelocity: number
  from: string
  outline?: boolean
}) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [0, 1000], [0, 5], { clamp: false })
  // Content is two identical halves, so wrapping within [-50%, 0] is seamless.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)
  const direction = React.useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const b = boost.get()
    if (b < 0) direction.current = -1
    else if (b > 0) direction.current = 1
    const step = direction.current * baseVelocity * (delta / 1000)
    baseX.set(baseX.get() + step + step * Math.abs(b))
  })

  return (
    <motion.div
      initial={{ x: from, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: ease.out, delay: 0.2 }}
      className="overflow-hidden"
    >
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap">
        {Array.from({ length: 4 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "flex items-center gap-[0.25em] pr-[0.25em] text-[clamp(4.5rem,15vw,13rem)] leading-[0.9] font-semibold tracking-[-0.05em] uppercase",
              outline && "text-transparent [-webkit-text-stroke:1.5px_var(--foreground)]"
            )}
          >
            {text}
            <span className="text-[0.4em] text-brand [-webkit-text-stroke:0]">✦</span>
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}
