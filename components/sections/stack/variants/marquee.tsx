"use client"

import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"

import { Marquee } from "@/components/common/marquee"
import { TechIcon } from "@/components/common/tech-icon"
import { techCategories, techs, type Tech } from "@/content/stack"
import { SectionHeading, type StackProps } from "../shared"

const rows: Tech[][] = [0, 1, 2].map((r) => techs.filter((_, i) => i % 3 === r))

/** Three logo rows drifting in alternating directions; hovering a row pauses it. */
export function MarqueeStack({ copy }: StackProps) {
  return (
    <section id="stack" className="relative overflow-hidden py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />

      <div className="relative mx-auto max-w-6xl px-6 text-center md:px-8">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          intro={copy.intro}
          className="[&_p]:mx-auto"
        />
      </div>

      {/* Full list for assistive tech; the moving rows are decorative duplicates. */}
      <ul className="sr-only">
        {techs.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>

      <div aria-hidden className="relative mt-16 flex flex-col gap-4">
        {rows.map((row, i) => (
          <Marquee
            key={i}
            items={row.map((tech) => (
              <Tile key={tech.name} tech={tech} />
            ))}
            duration={40 + i * 8}
            reverse={i % 2 === 1}
            pauseOnHover
            itemClassName="pr-4"
          />
        ))}
      </div>

      <dl className="relative mx-auto mt-16 flex max-w-6xl justify-center gap-12 px-6 md:px-8">
        <Stat value={techs.length} label={copy.tools} />
        <Stat value={techCategories.length} label={copy.categoriesLabel} />
      </dl>
    </section>
  )
}

function Tile({ tech }: { tech: Tech }) {
  return (
    <span className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/60 py-4 pr-6 pl-4 transition-colors duration-300 hover:border-brand/50">
      <span className="grid size-12 place-items-center rounded-xl bg-black text-muted-foreground transition-colors duration-300 group-hover:text-brand">
        <TechIcon tech={tech} className="size-6" />
      </span>
      <span className="text-lg font-medium whitespace-nowrap">{tech.name}</span>
    </span>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <dd className="order-first text-4xl font-semibold tracking-tight">
        <CountingNumber number={value} inView />
      </dd>
      <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
    </div>
  )
}
