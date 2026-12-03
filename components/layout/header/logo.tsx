"use client"

import * as React from "react"
import { RollingText } from "@animate-ui/react/primitives/texts/rolling"

import { site } from "@/content/site"
import { useReplay } from "@/hooks/use-replay"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"

const roll = { duration: 0.5, delay: 0.035, ease: ease.out }

/** `anderson.fachina` wordmark. Rolls in on load and rolls again on hover. */
export function Logo({
  label,
  className,
  onClick,
}: {
  /** Accessible suffix, e.g. "back to top". */
  label: string
  className?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}) {
  const [run, replay] = useReplay()

  return (
    <a
      href="#top"
      onClick={onClick}
      onMouseEnter={replay}
      onFocus={replay}
      aria-label={`${site.logo.first}.${site.logo.last}, ${label}`}
      className={cn(
        "group inline-flex items-baseline rounded-md font-mono text-sm font-medium tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <span aria-hidden className="flex items-baseline">
        <RollingText key={`a-${run}`} text={site.logo.first} transition={roll} />
        <span className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5">
          .
        </span>
        <RollingText
          key={`b-${run}`}
          text={site.logo.last}
          transition={roll}
          delay={run === 0 ? 300 : 0}
          className="text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
        />
      </span>
    </a>
  )
}
