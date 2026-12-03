import type { ComponentType } from "react"

import type { Composition } from "@/lib/composition"
import type { AboutProps } from "../shared"
import { ChaptersAbout } from "./chapters"
import { HorizontalAbout } from "./horizontal"
import { RevealAbout } from "./reveal"
import { SplitAbout } from "./split"
import { TimelineAbout } from "./timeline"

/** Keys match `compositionIds.about` in lib/composition.ts and `playground.about.variants` in the dictionaries. */
export const aboutVariants = {
  timeline: TimelineAbout,
  reveal: RevealAbout,
  horizontal: HorizontalAbout,
  split: SplitAbout,
  chapters: ChaptersAbout,
} satisfies Record<Composition["about"], ComponentType<AboutProps>>

export type AboutVariant = keyof typeof aboutVariants

export const aboutVariantIds = Object.keys(aboutVariants) as AboutVariant[]
