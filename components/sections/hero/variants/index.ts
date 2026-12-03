import type { ComponentType } from "react"

import type { Composition } from "@/lib/composition"
import type { HeroProps } from "../shared"
import { BentoHero } from "./bento"
import { KineticHero } from "./kinetic"
import { OrbitHero } from "./orbit"
import { SpotlightHero } from "./spotlight"
import { TerminalHero } from "./terminal"

/** Keys match `compositionIds.hero` in lib/composition.ts and `playground.heroes.variants` in the dictionaries. */
export const heroVariants = {
  spotlight: SpotlightHero,
  terminal: TerminalHero,
  kinetic: KineticHero,
  orbit: OrbitHero,
  bento: BentoHero,
} satisfies Record<Composition["hero"], ComponentType<HeroProps>>

export type HeroVariant = keyof typeof heroVariants

export const heroVariantIds = Object.keys(heroVariants) as HeroVariant[]
