"use client"

import * as React from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { RollingText } from "@animate-ui/react/primitives/texts/rolling"

import { sectionIds, type SectionId } from "@/content/site"
import { useActiveSection } from "@/hooks/use-active-section"
import { useReplay } from "@/hooks/use-replay"
import { ease, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { LocaleSwitcher } from "../locale-switcher"
import { Logo } from "../logo"
import { MobileMenu } from "../mobile-menu"
import type { HeaderProps } from "../types"

const roll = { duration: 0.45, delay: 0.025, ease: ease.out }

/**
 * No bar at all: the logo holds the top-left corner and a stacked index holds the
 * top-right. Slides away while scrolling down, returns on the first scroll up.
 */
export function CornersHeader({ lang, nav }: HeaderProps) {
  const active = useActiveSection(sectionIds)
  const { scrollY } = useScroll()
  const [hidden, setHidden] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(y > 120 && y > previous)
  })

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={hidden ? { y: "-110%", opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: ease.out }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      {/* Mobile: same geometry as the other bars so the menu wipe lines up. */}
      <div className="px-3 pt-3 md:hidden">
        <div className="flex h-14 items-center justify-between pr-1.5 pl-5">
          <Logo label={nav.backToTop} className="pointer-events-auto" />
          <MobileMenu lang={lang} nav={nav} active={active} className="pointer-events-auto" />
        </div>
      </div>

      <div className="hidden items-start justify-between p-8 md:flex">
        <Logo label={nav.backToTop} className="pointer-events-auto" />

        <div className="pointer-events-auto flex flex-col items-end gap-5">
          <nav aria-label={nav.label}>
            <ul className="flex flex-col items-end gap-1">
              {sectionIds.map((id, i) => (
                <li key={id}>
                  <RollLink id={id} index={i + 1} label={nav[id]} active={active === id} />
                </li>
              ))}
            </ul>
          </nav>
          <LocaleSwitcher lang={lang} label={nav.language} />
        </div>
      </div>
    </motion.header>
  )
}

function RollLink({
  id,
  index,
  label,
  active,
}: {
  id: SectionId
  index: number
  label: string
  active: boolean
}) {
  const [run, replay] = useReplay(600)

  return (
    <a
      href={`#${id}`}
      onMouseEnter={replay}
      onFocus={replay}
      aria-current={active ? "location" : undefined}
      className="group flex items-center gap-3 rounded-md py-0.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="relative flex w-3 justify-center">
        {active && (
          <motion.span
            layoutId="corners-active-dot"
            transition={spring.pop}
            aria-hidden
            className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px] shadow-brand/60"
          />
        )}
      </span>
      <RollingText
        key={run}
        text={label}
        transition={roll}
        className={cn(
          "transition-colors duration-300",
          active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
        )}
      />
      <span aria-hidden className="font-mono text-[0.65rem] text-primary">
        0{index}
      </span>
    </a>
  )
}
