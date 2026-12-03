"use client"

import { ArrowUpRight } from "lucide-react"
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Cyan "Let's talk" pill that drifts toward the cursor. */
export function ContactCta({ label, className }: { label: string; className?: string }) {
  return (
    <Magnetic strength={0.3} range={90} className={cn("hidden md:block", className)}>
      <Button asChild size="pill-sm">
        <a href="#contact">
          {label}
          <ArrowUpRight
            data-icon="inline-end"
            className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
          />
        </a>
      </Button>
    </Magnetic>
  )
}
