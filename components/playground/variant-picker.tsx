"use client"

import * as React from "react"
import { motion } from "motion/react"

import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

type VariantCopy = { name: string; description: string }

type PickerProps<Id extends string> = {
  ids: readonly Id[]
  variants: Record<Id, VariantCopy>
  label: string
  value: Id
  onChange: (id: Id) => void
  className?: string
}

/** Radio cards with name and description; the active wash slides between cards. */
export function VariantCards<Id extends string>({
  ids,
  variants,
  label,
  current,
  value,
  onChange,
  className,
}: PickerProps<Id> & { current: string }) {
  const layoutId = React.useId()
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-5", className)}
    >
      {ids.map((id, i) => {
        const checked = id === value
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(id)}
            className={cn(
              "group relative flex flex-col gap-2 rounded-2xl border p-5 text-left outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
              checked ? "border-brand/50" : "border-border hover:border-white/25"
            )}
          >
            {checked && (
              <motion.span
                layoutId={layoutId}
                transition={spring.dialog}
                aria-hidden
                className="absolute inset-0 rounded-2xl bg-brand-muted"
              />
            )}
            <span className="relative flex items-center justify-between font-mono text-xs">
              <span className={checked ? "text-primary" : "text-muted-foreground"}>0{i + 1}</span>
              {checked && <span className="text-primary">● {current}</span>}
            </span>
            <span className="relative font-medium">{variants[id].name}</span>
            <span className="relative text-sm text-muted-foreground">{variants[id].description}</span>
          </button>
        )
      })}
    </div>
  )
}

/** Compact floating switcher for changing variants mid-scroll. Position it via `className`. */
export function VariantSwitcher<Id extends string>({
  ids,
  variants,
  label,
  value,
  onChange,
  orientation = "vertical",
  className,
}: PickerProps<Id> & { orientation?: "horizontal" | "vertical" }) {
  const layoutId = React.useId()
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      role="radiogroup"
      aria-label={label}
      className={cn(
        "z-[55] flex gap-1 rounded-2xl border border-border bg-black/70 p-1.5 backdrop-blur-xl",
        orientation === "vertical" ? "flex-col" : "overflow-x-auto",
        className
      )}
    >
      {ids.map((id) => {
        const checked = id === value
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(id)}
            className={cn(
              "relative shrink-0 rounded-xl px-3 py-1.5 text-left text-xs whitespace-nowrap outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
              checked ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {checked && (
              <motion.span
                layoutId={layoutId}
                transition={spring.pop}
                aria-hidden
                className="absolute inset-0 rounded-xl bg-primary"
              />
            )}
            <span className="relative">{variants[id].name}</span>
          </button>
        )
      })}
    </motion.div>
  )
}
