"use client"

import * as React from "react"
import { motion, useMotionValue, useTransform } from "motion/react"
import { ArrowRight } from "lucide-react"

import { usePinnedProgress } from "@/hooks/use-pinned-progress"
import { type AboutProps } from "../shared"

/** Vertical scroll drives a horizontal track of chapter cards while the section is pinned. */
export function HorizontalAbout({ copy }: AboutProps) {
  const sectionRef = React.useRef<HTMLElement>(null)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const distance = useMotionValue(0)

  React.useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => distance.set(Math.max(0, track.scrollWidth - window.innerWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [distance])

  // 400vh of pin: rests half a screen at each end, travels over the 300vh between.
  const progress = usePinnedProgress(sectionRef, 0.125)
  const x = useTransform(() => -progress.get() * distance.get())
  const total = copy.milestones.length

  return (
    <section id="about" ref={sectionRef} className="relative h-[500vh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-6 px-6 md:px-[8vw]">
          <div className="flex w-[85vw] shrink-0 flex-col justify-center md:w-[38vw]">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">{copy.eyebrow}</p>
            <h2 className="mt-4 text-title font-semibold">{copy.title}</h2>
            <p className="mt-5 text-lg text-muted-foreground">{copy.intro}</p>
            <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              {copy.journey}
              <ArrowRight className="size-4 text-primary" />
            </p>
          </div>

          {copy.milestones.map((m, i) => (
            <article
              key={m.year}
              className="group relative flex h-[62svh] w-[80vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/60 p-8 transition-colors duration-500 hover:border-brand/40 md:w-[32vw]"
            >
              <div aria-hidden className="absolute inset-0 bg-grid opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="relative font-mono text-xs text-muted-foreground">
                <span className="text-primary">0{i + 1}</span> / 0{total}
              </p>
              <p className="relative text-[clamp(4rem,9vw,8rem)] leading-none font-semibold tracking-tighter text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--foreground)] group-hover:text-brand group-hover:[-webkit-text-stroke:0]">
                {m.year}
              </p>
              <div className="relative">
                <h3 className="text-2xl font-semibold tracking-tight">{m.title}</h3>
                <p className="mt-2 text-muted-foreground">{m.description}</p>
              </div>
            </article>
          ))}
        </motion.div>

        <div aria-hidden className="mx-6 mt-10 h-px bg-border md:mx-[8vw]">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-brand" />
        </div>
      </div>
    </section>
  )
}
