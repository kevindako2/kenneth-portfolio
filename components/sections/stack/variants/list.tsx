"use client"

import { motion } from "motion/react"
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight"

import { TechIcon } from "@/components/common/tech-icon"
import { techCategories, techsByCategory } from "@/content/stack"
import { fadeUp, inView } from "@/lib/motion"
import { LevelMeter, SectionHeading, type StackProps } from "../shared"

/** Editorial list grouped by category; a highlight slides between hovered rows. */
export function ListStack({ copy }: StackProps) {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-32 md:px-8">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {techCategories.map((category, ci) => {
          const items = techsByCategory(category)
          return (
            <motion.div
              key={category}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
            >
              <div className="flex items-baseline justify-between border-b border-border pb-3">
                <h3 className="flex items-baseline gap-3 text-lg font-semibold">
                  <span className="font-mono text-xs text-primary">0{ci + 1}</span>
                  {copy.categories[category]}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {items.length} {copy.tools}
                </span>
              </div>

              <Highlight controlledItems hover click={false} className="rounded-xl bg-white/5">
                <ul className="mt-2">
                  {items.map((tech) => {
                    const levelLabel = copy.levels[tech.level - 1]
                    return (
                      <li key={tech.name}>
                        <HighlightItem value={tech.name}>
                          <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl px-3 py-3">
                            <span className="text-muted-foreground transition-colors duration-300 group-hover:text-brand">
                              <TechIcon tech={tech} className="size-5" />
                            </span>
                            <span className="font-medium">{tech.name}</span>
                            <span className="flex items-center gap-3">
                              <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                                {levelLabel}
                              </span>
                              <LevelMeter level={tech.level} label={`${copy.proficiency} ${levelLabel}`} />
                            </span>
                          </div>
                        </HighlightItem>
                      </li>
                    )
                  })}
                </ul>
              </Highlight>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
