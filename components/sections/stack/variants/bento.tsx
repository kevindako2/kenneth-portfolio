"use client"

import { motion, type Variants } from "motion/react"
import { Shine } from "@animate-ui/react/primitives/effects/shine"

import { TechIcon } from "@/components/common/tech-icon"
import { techCategories, techsByCategory, type TechCategory } from "@/content/stack"
import { ease, staggerContainer } from "@/lib/motion"
import { SectionHeading, TechChip, type StackProps } from "../shared"

/** Wide and narrow cards alternate row by row. */
const span: Record<TechCategory, string> = {
  frontend: "md:col-span-2",
  styling: "md:col-span-1",
  data: "md:col-span-1",
  tooling: "md:col-span-2",
  backend: "md:col-span-2",
  mobile: "md:col-span-1",
}

const cardIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out } },
}

/** One card per category; a light sweep crosses the card on hover. */
export function BentoStack({ copy }: StackProps) {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-32 md:px-8">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <motion.ul
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid gap-3 md:grid-cols-3"
      >
        {techCategories.map((category) => {
          const items = techsByCategory(category)
          const lead = items[0]
          return (
            <motion.li key={category} variants={cardIn} className={span[category]}>
              <Shine enableOnHover color="var(--brand)" opacity={0.25} duration={900} asChild>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 transition-colors duration-500 hover:border-brand/40 md:p-8">
                  {/* Oversized faint mark of the category's lead tool. */}
                  <TechIcon
                    tech={lead}
                    className="pointer-events-none absolute -right-6 -bottom-6 size-40 text-white/[0.03] transition-[color,rotate] duration-700 group-hover:-rotate-6 group-hover:text-brand/10"
                  />
                  <div className="relative flex items-baseline justify-between">
                    <h3 className="text-xl font-semibold tracking-tight">{copy.categories[category]}</h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {items.length} {copy.tools}
                    </span>
                  </div>
                  <ul className="relative mt-6 flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <li key={tech.name}>
                        <TechChip tech={tech} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Shine>
            </motion.li>
          )
        })}
      </motion.ul>
    </section>
  )
}
