import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Prev/next button for the Swiper sliders. Hidden until its `group/slider` parent is hovered
 * (or the button is focused); fades out at the edge it can't go past.
 */
export function SliderArrow({
  direction,
  label,
  disabled,
  onClick,
  className,
}: {
  direction: "prev" | "next"
  label: string
  disabled: boolean
  onClick: () => void
  className?: string
}) {
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      // Keep presses from reaching the slide underneath (drag or click-to-open).
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={cn(
        "absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-white opacity-0 backdrop-blur outline-none transition-[opacity,color,border-color] duration-300 hover:border-brand hover:text-brand focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 group-hover/slider:opacity-100 disabled:pointer-events-none group-hover/slider:disabled:opacity-0",
        direction === "prev" ? "left-3" : "right-3",
        className
      )}
    >
      <Icon className="size-4" />
    </button>
  )
}
