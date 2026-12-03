"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { TechIcon } from "@/components/common/tech-icon"
import { techCategories, techs, type TechCategory } from "@/content/stack"
import { ease, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { LevelMeter, SectionHeading, type StackProps } from "../shared"

type Filter = TechCategory | "all"

/** Category pills filter a tile grid; tiles reflow with shared layout animations. */
export function FilterStack({ copy }: StackProps) {
  const [filter, setFilter] = React.useState<Filter>("all")
  const pillId = React.useId()
  const shown = filter === "all" ? techs : techs.filter((t) => t.category === filter)
  const filters: Filter[] = ["all", ...techCategories]

  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-32 md:px-8">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <div role="radiogroup" aria-label={copy.eyebrow} className="mt-12 flex flex-wrap gap-2">
        {filters.map((f) => {
          const checked = f === filter
          const count = f === "all" ? techs.length : techs.filter((t) => t.category === f).length
          return (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full border px-4 py-2 text-sm outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
                checked
                  ? "border-transparent text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {checked && (
                <motion.span
                  layoutId={pillId}
                  transition={spring.pop}
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}
              <span className="relative">
                {f === "all" ? copy.all : copy.categories[f]}
                <span className={cn("ml-2 font-mono text-xs", checked ? "opacity-70" : "text-primary")}>
                  {count}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <motion.ul layout className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((tech) => (
            <motion.li
              key={tech.name}
              layout
              initial={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: ease.out, layout: spring.dialog }}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-surface/60 p-5 transition-colors duration-300 hover:border-brand/40"
            >
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,var(--brand-muted),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-black text-muted-foreground transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:text-brand">
                  <TechIcon tech={tech} className="size-5" />
                </span>
                <span className="font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  {copy.categories[tech.category]}
                </span>
              </div>
              <div className="relative">
                <p className="font-medium">{tech.name}</p>
                <LevelMeter
                  level={tech.level}
                  label={`${copy.proficiency} ${copy.levels[tech.level - 1]}`}
                  className="mt-2"
                />
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
