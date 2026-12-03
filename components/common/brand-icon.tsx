import type { BrandMark } from "@/content/brand-marks"

import { cn } from "@/lib/utils"

/** Monochrome brand mark (inherits `currentColor`), or a monogram of `label` when there is none. */
export function BrandIcon({
  icon,
  label,
  className,
}: {
  icon?: BrandMark
  label: string
  className?: string
}) {
  if (!icon) {
    return (
      <span
        aria-hidden
        className={cn("grid place-items-center font-mono text-[0.7em] leading-none font-bold", className)}
      >
        {label.slice(0, 2)}
      </span>
    )
  }
  return (
    <svg viewBox={icon.viewBox ?? "0 0 24 24"} aria-hidden fill="currentColor" className={cn("size-5", className)}>
      <path d={icon.path} />
    </svg>
  )
}
