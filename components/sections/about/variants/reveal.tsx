"use client"

import * as React from "react"
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react"

import { usePinnedProgress } from "@/hooks/use-pinned-progress"
import { cn } from "@/lib/utils"
import { parseEmphasis, type AboutProps, type EmphasisWord } from "../shared"

/** Pinned statement; each word brightens in sequence as the section scrolls past. */
export function RevealAbout({ copy }: AboutProps) {
  const ref = React.useRef<HTMLElement>(null)
  // 300vh of pin: rests half a screen at each end, reveals over the 200vh between.
  const progress = usePinnedProgress(ref, 1 / 6)
  const words = parseEmphasis(copy.statement)
  const introOpacity = useTransform(progress, [0.8, 0.95], [0, 1])
  const introY = useTransform(progress, [0.8, 0.95], [20, 0])

  return (
    <section id="about" ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
        <div className="relative mx-auto w-full max-w-5xl px-6 md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">{copy.eyebrow}</p>
          <p className="mt-8 text-[clamp(1.75rem,3.5vw+0.5rem,3.75rem)] leading-[1.15] font-semibold tracking-[-0.03em]">
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                progress={progress}
                range={[(i / words.length) * 0.75, ((i + 1) / words.length) * 0.75]}
              />
            ))}
          </p>
          <motion.p
            style={{ opacity: introOpacity, y: introY }}
            className="mt-10 max-w-xl text-lg text-muted-foreground"
          >
            {copy.intro}
          </motion.p>
        </div>

        <ProgressRail progress={progress} />
      </div>
    </section>
  )
}

function Word({
  word,
  progress,
  range,
}: {
  word: EmphasisWord
  progress: MotionValue<number>
  range: [number, number]
}) {
  const reduce = useReducedMotion()
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <>
      <motion.span
        style={{ opacity: reduce ? 1 : opacity }}
        className={cn(word.emphasis && "text-brand")}
      >
        {word.text}
      </motion.span>{" "}
    </>
  )
}

function ProgressRail({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden className="absolute right-6 bottom-10 left-6 mx-auto h-px max-w-5xl bg-border md:right-8 md:left-8">
      <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-brand" />
    </div>
  )
}
