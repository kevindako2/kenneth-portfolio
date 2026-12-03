"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { headerVariants } from "@/components/layout/header/variants"
import type { NavDict } from "@/components/layout/header/types"
import {
  heroVariantIds,
  heroVariants,
  type HeroVariant,
} from "@/components/sections/hero/variants"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { headerOffset, saveCompositionPart, type Composition } from "@/lib/composition"
import { cn } from "@/lib/utils"
import { VariantCards, VariantSwitcher } from "./variant-picker"

/** Renders the chosen hero full-screen under the live header, with a switcher docked at the bottom. */
export function HeroPlayground({
  lang,
  nav,
  hero,
  copy,
  composition,
  children,
}: {
  lang: Locale
  nav: NavDict
  hero: Dictionary["hero"]
  copy: Dictionary["playground"]
  /** The visitor's saved picks: header shown around the preview, hero to start from. */
  composition: Composition
  children: React.ReactNode
}) {
  const [variant, setVariant] = React.useState(composition.hero)
  const Header = headerVariants[composition.header]
  const Hero = heroVariants[variant]
  const picker = {
    ids: heroVariantIds,
    variants: copy.heroes.variants,
    label: copy.switcherLabel,
    value: variant,
    onChange: (id: HeroVariant) => {
      setVariant(id)
      saveCompositionPart("hero", id)
    },
  }

  return (
    <>
      <Header lang={lang} nav={nav} />

      <main id="top" className={cn("relative flex-1", headerOffset(composition.header))}>
        {/* Opacity-only wrapper: no transform, so nothing inside loses fixed positioning. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={variant}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Hero copy={hero} />
          </motion.div>
        </AnimatePresence>

        <section className="mx-auto max-w-6xl border-t px-6 py-24 md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">{copy.eyebrow}</p>
          <h2 className="mt-4 text-title font-semibold">{copy.heroes.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{copy.heroes.intro}</p>
          <VariantCards {...picker} current={copy.current} className="mt-10" />
        </section>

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
