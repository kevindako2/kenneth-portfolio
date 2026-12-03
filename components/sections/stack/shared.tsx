"use client"

import { motion } from "motion/react"

import { TechIcon } from "@/components/common/tech-icon"
import type { Tech } from "@/content/stack"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"

export type StackCopy = Dictionary["stack"]
export type StackProps = { copy: StackCopy }

export { SectionHeading } from "@/components/common/section-heading"

/** Icon + name pill. */
export function TechChip({ tech, className }: { tech: Tech; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-black/40 px-3 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors duration-300 hover:border-brand/40 hover:text-foreground",
        className
      )}
    >
      <TechIcon tech={tech} className="size-4" />
      {tech.name}
    </span>
  )
}

/** Five-segment level meter; segments fill in sequence when scrolled into view. */
export function LevelMeter({ level, label, className }: { level: number; label: string; className?: string }) {
  return (
    <span role="img" aria-label={label} className={cn("flex gap-1", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="relative h-1.5 w-5 overflow-hidden rounded-full bg-white/10">
          {i < level && (
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08, ease: ease.out }}
              className="absolute inset-0 origin-left rounded-full bg-brand"
            />
          )}
        </span>
      ))}
    </span>
  )
}
