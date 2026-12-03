"use client"

import { motion } from "motion/react"
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight"

import { sectionIds, type SectionId } from "@/content/site"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import type { NavDict } from "./types"

/**
 * Two layers of feedback: a pill that slides under the hovered link (Animate UI
 * Highlight) and a cyan dot that glides to the section currently in view.
 */
export function DesktopNav({
  nav,
  active,
  className,
}: {
  nav: NavDict
  active: SectionId | null
  className?: string
}) {
  return (
    <nav aria-label={nav.label} className={cn("hidden md:block", className)}>
      <Highlight
        controlledItems
        hover
        click={false}
        exitDelay={100}
        className="rounded-full bg-white/8"
      >
        <ul className="flex items-center">
          {sectionIds.map((id) => {
            const isActive = active === id
            return (
              <li key={id}>
                <HighlightItem value={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {nav[id]}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={spring.pop}
                        aria-hidden
                        className="absolute inset-x-0 bottom-0.5 mx-auto size-1 rounded-full bg-brand shadow-[0_0_10px_2px] shadow-brand/60"
                      />
                    )}
                  </a>
                </HighlightItem>
              </li>
            )
          })}
        </ul>
      </Highlight>
    </nav>
  )
}
