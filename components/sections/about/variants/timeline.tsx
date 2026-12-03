"use client"

import * as React from "react"
import { motion, useScroll, useSpring } from "motion/react"

import { ease, inView, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { SectionHeading, type AboutCopy, type AboutProps } from "../shared"

/** Vertical timeline whose line draws with scroll; milestones alternate sides on desktop. */
export function TimelineAbout({ copy }: AboutProps) {
  const listRef = React.useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 50%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-32 md:px-8">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        className="md:mx-auto md:max-w-2xl md:text-center md:[&_p]:mx-auto"
      />

      <ol ref={listRef} className="relative mt-20 space-y-16 md:space-y-24">
        <span aria-hidden className="absolute inset-y-0 left-[11px] w-px bg-border md:left-1/2" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute inset-y-0 left-[11px] w-px origin-top bg-brand shadow-[0_0_10px] shadow-brand md:left-1/2"
        />
        {copy.milestones.map((milestone, i) => (
          <Milestone key={milestone.year} {...milestone} left={i % 2 === 0} />
        ))}
      </ol>
    </section>
  )
}

function Milestone({
  year,
  title,
  description,
  left,
}: AboutCopy["milestones"][number] & { left: boolean }) {
  return (
    <li className="relative grid pl-10 md:grid-cols-2 md:pl-0">
      <motion.span
        aria-hidden
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -35% 0px" }}
        transition={spring.pop}
        className="absolute top-1 left-[5px] size-[13px] rounded-full border-2 border-brand bg-black shadow-[0_0_12px] shadow-brand/60 md:left-1/2 md:-ml-[6px]"
      />
      <motion.div
        initial={{ opacity: 0, x: left ? -40 : 40, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={inView}
        transition={{ duration: 0.7, ease: ease.out }}
        className={cn(left ? "md:pr-14 md:text-right" : "md:col-start-2 md:pl-14")}
      >
        <p className="font-mono text-sm text-primary">{year}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </motion.div>
    </li>
  )
}
