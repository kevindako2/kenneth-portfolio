import type { ComponentType } from "react"

import type { Composition } from "@/lib/composition"
import type { ContactProps } from "../shared"
import { CardContact } from "./card"
import { ChatContact } from "./chat"
import { CtaContact } from "./cta"
import { FormContact } from "./form"
import { MarqueeContact } from "./marquee"

/** Keys match `compositionIds.contact` in lib/composition.ts and `playground.contact.variants` in the dictionaries. */
export const contactVariants = {
  cta: CtaContact,
  form: FormContact,
  chat: ChatContact,
  marquee: MarqueeContact,
  card: CardContact,
} satisfies Record<Composition["contact"], ComponentType<ContactProps>>

export type ContactVariant = keyof typeof contactVariants

export const contactVariantIds = Object.keys(contactVariants) as ContactVariant[]
