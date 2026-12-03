import * as React from "react"

import { cn } from "@/lib/utils"

/** Seamless CSS marquee. Items render twice; the copy is hidden from assistive tech. */
export function Marquee({
  items,
  duration = 30,
  reverse = false,
  pauseOnHover = false,
  className,
  itemClassName,
}: {
  items: readonly React.ReactNode[]
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  className?: string
  itemClassName?: string
}) {
  return (
    <div
      className={cn(
        "flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className
      )}
    >
      <div
        className={cn(
          "flex w-max animate-marquee motion-reduce:animate-none",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : undefined,
          } as React.CSSProperties
        }
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} aria-hidden={i >= items.length || undefined} className={itemClassName}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
