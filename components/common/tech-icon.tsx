import type { Tech } from "@/content/stack"
import { BrandIcon } from "./brand-icon"

/** Monochrome brand mark of a technology; monogram when no mark exists. */
export function TechIcon({ tech, className }: { tech: Tech; className?: string }) {
  return <BrandIcon icon={tech.icon} label={tech.name} className={className} />
}
