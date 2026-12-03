"use client"

import { motion } from "motion/react"
import { ArrowRight, Download } from "lucide-react"
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"
import {
  RotatingText,
  RotatingTextContainer,
} from "@animate-ui/react/primitives/texts/rotating"

import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { cn } from "@/lib/utils"

export type HeroCopy = Dictionary["hero"]
export type HeroProps = { copy: HeroCopy }

/** Primary (magnetic, cyan) and secondary (outline) calls to action. */
export function HeroCtas({ copy, className }: HeroProps & { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <Magnetic strength={0.25} range={100}>
        <Button asChild size="pill">
          <a href="#work">
            {copy.ctaPrimary}
            <ArrowRight
              data-icon="inline-end"
              className="transition-transform duration-300 group-hover/button:translate-x-1"
            />
          </a>
        </Button>
      </Magnetic>
      <Button asChild size="pill" variant="outline">
        <a href="#contact">{copy.ctaSecondary}</a>
      </Button>
      <Button asChild size="pill" variant="outline">
        <a href={copy.cvHref} download>
          <Download aria-hidden="true" />
          {copy.cvLabel}
        </a>
      </Button>
    </div>
  )
}

/** Cycles through the roles with a vertical slot-machine swap. Renders block elements. */
export function RoleRotator({ roles, className }: { roles: string[]; className?: string }) {
  return (
    <RotatingTextContainer text={roles} duration={2400} y={-32} className={className}>
      <RotatingText />
    </RotatingTextContainer>
  )
}

/** "Scroll" label over a hairline with a cyan drop falling through it. */
export function ScrollCue({ label, className }: { label: string; className?: string }) {
  return (
    <a
      href="#about"
      className={cn(
        "group flex flex-col items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground",
        className
      )}
    >
      {label}
      <span aria-hidden className="relative h-12 w-px overflow-hidden bg-border">
        <motion.span
          className="absolute inset-x-0 h-4 bg-brand"
          animate={{ y: ["-100%", "300%"] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </a>
  )
}
