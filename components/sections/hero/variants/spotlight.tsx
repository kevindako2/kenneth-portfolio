"use client"

import { motion, useMotionTemplate, useMotionValue } from "motion/react"
import { HighlightText } from "@animate-ui/react/primitives/texts/highlight"
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting"

import { LiveDot } from "@/components/common/live-dot"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { HeroCtas, RoleRotator, ScrollCue, type HeroProps } from "../shared"

const charIn = {
  initial: { opacity: 0, y: "0.5em", filter: "blur(12px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
}

/**
 * Name assembles letter by letter; a cyan copy of the grid is revealed under a
 * spotlight that follows the pointer.
 */
export function SpotlightHero({ copy }: HeroProps) {
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const reveal = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, black, transparent 75%)`
  const glow = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, var(--brand-muted), transparent 70%)`

  const [before, after] = copy.tagline.split(copy.taglineHighlight)

  return (
    <section
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - rect.left)
        y.set(e.clientY - rect.top)
      }}
      onPointerLeave={() => {
        x.set(-1000)
        y.set(-1000)
      }}
      className="relative flex min-h-svh items-center overflow-hidden bg-grid"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
      <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        style={{ maskImage: reveal, WebkitMaskImage: reveal }}
        className="pointer-events-none absolute inset-0 bg-grid [--grid:var(--brand)]"
      />

      <motion.div
        variants={staggerContainer(0.12, 0.15)}
        initial="hidden"
        animate="visible"
        className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-36 md:px-8"
      >
        <motion.p
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-black/50 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur"
        >
          <LiveDot />
          {copy.available}
        </motion.p>

        <h1 className="mt-8 font-semibold">
          <motion.span variants={fadeUp} className="block text-lg font-normal text-muted-foreground md:text-xl">
            {copy.greeting}
          </motion.span>
          <span className="mt-2 block text-display">
            <SplittingText text="Anderson" type="chars" delay={250} {...charIn} />{" "}
            <SplittingText className="uppercase" text="Fachina" type="chars" delay={600} {...charIn} />
            {/* <span className="text-brand"> .</span> */}
          </span>
        </h1>

        <motion.div variants={fadeUp} className="mt-6 flex items-center gap-4 text-xl md:text-2xl">
          <span aria-hidden className="h-5 w-5 bg-brand" />
          <RoleRotator roles={copy.roles} />
        </motion.div>

        <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-muted-foreground">
          {before}
          <HighlightText
            text={copy.taglineHighlight}
            delay={1400}
            className="rounded-sm bg-[linear-gradient(var(--brand-muted),var(--brand-muted))] px-1 text-foreground"
          />
          {after}
        </motion.p>

        <motion.div variants={fadeUp}>
          <HeroCtas copy={copy} className="mt-10" />
        </motion.div>
      </motion.div>

      <ScrollCue label={copy.scroll} className="absolute bottom-8 left-1/2 -translate-x-1/2" />
    </section>
  )
}
