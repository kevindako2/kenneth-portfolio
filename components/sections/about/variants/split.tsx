"use client"

import * as React from "react"
import { useInView } from "motion/react"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { SlidingNumber } from "@animate-ui/react/primitives/texts/sliding-number"

import { stats } from "@/content/site"
import { cn } from "@/lib/utils"
import { SectionHeading, type AboutCopy, type AboutProps } from "../shared"

/** Pinned left column with a rolling year; chapters on the right set it as they reach the center. */
export function SplitAbout({ copy, statLabels }: AboutProps) {
  const [active, setActive] = React.useState(0)
  const milestones = copy.milestones

  return (
    <section id="about" className="relative mx-auto grid max-w-6xl gap-12 px-6 py-32 md:grid-cols-2 md:px-8">
      <div className="md:sticky md:top-28 md:h-fit">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

        <div className="mt-12 hidden md:block" aria-hidden>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{copy.journey}</p>
          <SlidingNumber
            number={milestones[active].year}
            initiallyStable
            className="mt-2 text-[clamp(4.5rem,9vw,8rem)] leading-none font-semibold tracking-tighter text-brand"
          />
          <div className="mt-6 flex items-center gap-1.5">
            {milestones.map((m, i) => (
              <span
                key={m.year}
                className={cn(
                  "h-1 rounded-full transition-all duration-500",
                  i === active ? "w-8 bg-brand" : "w-2 bg-white/20"
                )}
              />
            ))}
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8">
          {(["years", "projects"] as const).map((key) => (
            <div key={key} className="flex flex-col">
              <dd className="order-first text-4xl font-semibold tracking-tight">
                <CountingNumber number={stats[key]} inView />
                <span className="text-brand">+</span>
              </dd>
              <dt className="font-mono text-xs text-muted-foreground">{statLabels[key]}</dt>
            </div>
          ))}
        </dl>
      </div>

      <ol className="flex flex-col">
        {milestones.map((m, i) => (
          <Chapter key={m.year} {...m} index={i} active={i === active} onActive={setActive} />
        ))}
      </ol>
    </section>
  )
}

function Chapter({
  year,
  title,
  description,
  index,
  active,
  onActive,
}: AboutCopy["milestones"][number] & {
  index: number
  active: boolean
  onActive: (i: number) => void
}) {
  const ref = React.useRef<HTMLLIElement>(null)
  const centered = useInView(ref, { margin: "-45% 0px -45% 0px" })

  React.useEffect(() => {
    if (centered) onActive(index)
  }, [centered, index, onActive])

  return (
    <li
      ref={ref}
      className={cn(
        "flex min-h-[55svh] flex-col justify-center border-l pl-8 transition-[opacity,border-color] duration-500",
        active ? "border-brand opacity-100" : "border-border md:opacity-30"
      )}
    >
      <p className="font-mono text-sm text-primary">{year}</p>
      <h3 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 max-w-md text-lg text-muted-foreground">{description}</p>
    </li>
  )
}
