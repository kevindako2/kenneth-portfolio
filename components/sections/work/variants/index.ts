import type { ComponentType } from "react"

import type { Composition } from "@/lib/composition"
import type { WorkProps } from "../shared"
import { CarouselWork } from "./carousel"
import { GridWork } from "./grid"
import { ListWork } from "./list"
import { ShowcaseWork } from "./showcase"
import { StackWork } from "./stack"

/** Keys match `compositionIds.work` in lib/composition.ts and `playground.work.variants` in the dictionaries. */
export const workVariants = {
  grid: GridWork,
  stack: StackWork,
  list: ListWork,
  carousel: CarouselWork,
  showcase: ShowcaseWork,
} satisfies Record<Composition["work"], ComponentType<WorkProps>>

export type WorkVariant = keyof typeof workVariants

export const workVariantIds = Object.keys(workVariants) as WorkVariant[]
