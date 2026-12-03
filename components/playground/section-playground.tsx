"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { headerVariants } from "@/components/layout/header/variants"
import type { NavDict } from "@/components/layout/header/types"
import {
  aboutVariantIds,
  aboutVariants,
  type AboutVariant,
} from "@/components/sections/about/variants"
import {
  contactVariantIds,
  contactVariants,
  type ContactVariant,
} from "@/components/sections/contact/variants"
import {
  stackVariantIds,
  stackVariants,
  type StackVariant,
} from "@/components/sections/stack/variants"
import {
  workVariantIds,
  workVariants,
  type WorkVariant,
} from "@/components/sections/work/variants"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { headerOffset, saveCompositionPart, type Composition } from "@/lib/composition"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { VariantCards, VariantSwitcher } from "./variant-picker"

/** Content sections that can be previewed in place. Keys match `playground.<kind>` in the dictionaries. */
const sections = {
  about: aboutVariantIds as string[],
  stack: stackVariantIds as string[],
  work: workVariantIds as string[],
  contact: contactVariantIds as string[],
} as const

export type SectionKind = keyof typeof sections
type SectionDict = Pick<Dictionary, "about" | "hero" | "stack" | "work" | "contact" | "playground">

function SectionVariant({ kind, variant, dict }: { kind: SectionKind; variant: string; dict: SectionDict }) {
  if (kind === "about") {
    const About = aboutVariants[variant as AboutVariant]
    return <About copy={dict.about} statLabels={dict.hero.stats} />
  }
  if (kind === "stack") {
    const Stack = stackVariants[variant as StackVariant]
    return <Stack copy={dict.stack} />
  }
  if (kind === "work") {
    const Work = workVariants[variant as WorkVariant]
    return <Work copy={dict.work} />
  }
  const Contact = contactVariants[variant as ContactVariant]
  return <Contact copy={dict.contact} available={dict.hero.available} />
}

/** Picker on top, the chosen section variant below it, then the rest of the dummy page. */
export function SectionPlayground({
  kind,
  lang,
  nav,
  dict,
  composition,
  children,
}: {
  kind: SectionKind
  lang: Locale
  nav: NavDict
  dict: SectionDict
  /** The visitor's saved picks: header shown around the preview, variant to start from. */
  composition: Composition
  children: React.ReactNode
}) {
  const [variant, setVariant] = React.useState<string>(composition[kind])
  const Header = headerVariants[composition.header]
  const copy = dict.playground
  const page = copy[kind]
  const picker = {
    ids: sections[kind],
    variants: page.variants as Record<string, { name: string; description: string }>,
    label: copy.switcherLabel,
    value: variant,
    onChange: (id: string) => {
      setVariant(id)
      saveCompositionPart(kind, id as Composition[SectionKind])
    },
  }

  return (
    <>
      <Header lang={lang} nav={nav} />

      <main id="top" className={cn("relative flex-1", headerOffset(composition.header))}>
        <section className="relative bg-grid">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
          <motion.div
            variants={staggerContainer(0.08, 0.2)}
            initial="hidden"
            animate="visible"
            className="relative mx-auto max-w-6xl px-6 pt-36 pb-24 md:px-8"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs uppercase tracking-widest text-primary"
            >
              {copy.eyebrow}
            </motion.p>
            <motion.h1 variants={fadeUp} className="mt-4 text-display font-semibold">
              {page.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-muted-foreground">
              {page.intro}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-12">
              <VariantCards {...picker} current={copy.current} />
            </motion.div>
          </motion.div>
        </section>

        {/* Opacity-only wrapper so sticky/pinned variants keep working. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={variant}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t"
          >
            <SectionVariant kind={kind} variant={variant} dict={dict} />
          </motion.div>
        </AnimatePresence>

        {children}
      </main>

      <VariantSwitcher
        {...picker}
        orientation="horizontal"
        className="fixed inset-x-0 bottom-4 mx-auto w-fit max-w-[calc(100%-1.5rem)]"
      />
    </>
  )
}
