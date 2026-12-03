import type { ComponentType } from "react"

import type { Composition } from "@/lib/composition"
import type { StackProps } from "../shared"
import { BentoStack } from "./bento"
import { FilterStack } from "./filter"
import { ListStack } from "./list"
import { MarqueeStack } from "./marquee"
import { SphereStack } from "./sphere"

/** Keys match `compositionIds.stack` in lib/composition.ts and `playground.stack.variants` in the dictionaries. */
export const stackVariants = {
  bento: BentoStack,
  filter: FilterStack,
  marquee: MarqueeStack,
  sphere: SphereStack,
  list: ListStack,
} satisfies Record<Composition["stack"], ComponentType<StackProps>>

export type StackVariant = keyof typeof stackVariants

export const stackVariantIds = Object.keys(stackVariants) as StackVariant[]
