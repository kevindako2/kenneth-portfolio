import { cn } from "@/lib/utils"

/** Pulsing cyan dot for "live" / "available" states. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative flex size-2", className)}>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex size-full rounded-full bg-brand" />
    </span>
  )
}
