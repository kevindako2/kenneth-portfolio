"use client"

import { motion } from "motion/react"

import { fadeUp, inView, staggerContainer } from "@/lib/motion"

/** Eyebrow + title + optional intro, revealed when scrolled into view. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow: string
  title: string
  intro?: string
  className?: string
}) {
  return (
    <motion.div
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className={className}
    >
      <motion.p variants={fadeUp} className="font-mono text-xs uppercase tracking-widest text-primary">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="mt-4 text-title font-semibold">
        {title}
      </motion.h2>
      {intro && (
        <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg text-muted-foreground">
          {intro}
        </motion.p>
      )}
    </motion.div>
  )
}
