import type { ComponentType } from "react"

import type { Composition } from "@/lib/composition"
import type { HeaderProps } from "../types"
import { CornersHeader } from "./corners"
import { DockHeader } from "./dock"
import { IslandHeader } from "./island"
import { PillHeader } from "./pill"
import { RailHeader } from "./rail"

/** Keys match `compositionIds.header` in lib/composition.ts and `playground.variants` in the dictionaries. */
export const headerVariants = {
  pill: PillHeader,
  island: IslandHeader,
  corners: CornersHeader,
  rail: RailHeader,
  dock: DockHeader,
} satisfies Record<Composition["header"], ComponentType<HeaderProps>>

export type HeaderVariant = keyof typeof headerVariants

export const headerVariantIds = Object.keys(headerVariants) as HeaderVariant[]
