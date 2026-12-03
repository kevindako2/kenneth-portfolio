"use client"

import { motion, useReducedMotion } from "motion/react"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"

import { LiveDot } from "@/components/common/live-dot"
import { stats } from "@/content/site"
import { featuredStack as stack } from "@/content/stack"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { HeroCtas, RoleRotator, type HeroProps } from "../shared"

const rings = [
  { size: 560, duration: 50, items: stack.slice(0, 3) },
  { size: 860, duration: 80, items: stack.slice(3) },
]

/** Centered intro; the stack orbits around it on slow concentric rings. */
export function OrbitHero({ copy }: HeroProps) {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-grid pt-28 pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />

      <div aria-hidden className="pointer-events-none absolute inset-0">
        {rings.map((ring, i) => (
          <Ring key={ring.size} {...ring} reverse={i % 2 === 1} delay={0.3 + i * 0.2} />
        ))}
        {/* Vignette keeps the copy readable over the rings. */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,black_22%,transparent_48%)]" />
      </div>

      <motion.div
        variants={staggerContainer(0.1, 0.2)}
        initial="hidden"
        animate="visible"
        className="relative flex max-w-2xl flex-col items-center px-6 text-center"
      >
        <motion.p
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-black/60 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur"
        >
          <LiveDot />
          {copy.available}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="mt-6 text-[clamp(2.75rem,6vw+1rem,5.5rem)] leading-[0.95] font-semibold tracking-[-0.04em]"
        >
          <span className="block text-lg font-normal tracking-normal text-muted-foreground">
            {copy.greeting}
          </span>
          Anderson <span className="uppercase">Fachina</span><span className="text-brand">.</span>
        </motion.h1>
        <motion.div variants={fadeUp} className="mt-5 text-xl text-primary md:text-2xl">
          <RoleRotator roles={copy.roles} />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-muted-foreground">
          {copy.tagline}
        </motion.p>
        <motion.div variants={fadeUp}>
          <HeroCtas copy={copy} className="mt-8 justify-center" />
        </motion.div>

        <motion.dl variants={fadeUp} className="mt-12 grid grid-cols-2 gap-10">
          <Stat value={stats.years} label={copy.stats.years} />
          <Stat value={stats.projects} label={copy.stats.projects} />
        </motion.dl>
      </motion.div>
    </section>
  )
}

function Ring({
  size,
  duration,
  items,
  reverse,
  delay,
}: {
  size: number
  duration: number
  items: readonly string[]
  reverse: boolean
  delay: number
}) {
  const reduce = useReducedMotion()
  const turn = reverse ? -360 : 360
  const spin = reduce ? undefined : { rotate: turn }
  const counterSpin = reduce ? undefined : { rotate: -turn }
  const loop = { duration, repeat: Infinity, ease: "linear" } as const

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay, ease: [0.23, 1, 0.32, 1] }}
      style={{ width: size, height: size }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div animate={spin} transition={loop} className="size-full rounded-full border border-white/10">
        {items.map((item, i) => {
          const angle = (360 / items.length) * i
          return (
            <span
              key={item}
              className="absolute top-1/2 left-1/2"
              style={{ transform: `rotate(${angle}deg) translateX(${size / 2}px) rotate(${-angle}deg)` }}
            >
              <motion.span
                animate={counterSpin}
                transition={loop}
                className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-border bg-black px-3 py-1.5 font-mono text-xs whitespace-nowrap text-muted-foreground shadow-[0_0_24px_-6px] shadow-brand/40"
              >
                <span className="size-1.5 rounded-full bg-brand" />
                {item}
              </motion.span>
            </span>
          )
        })}
      </motion.div>
    </motion.div>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <dd className="order-first text-4xl font-semibold tracking-tight">
        <CountingNumber number={value} inView delay={900} />
        <span className="text-brand">+</span>
      </dd>
      <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
    </div>
  )
}
