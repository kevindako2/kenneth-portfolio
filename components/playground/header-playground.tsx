"use client"

import * as React from "react"
import { motion } from "motion/react"

import {
  headerVariantIds,
  headerVariants,
  type HeaderVariant,
} from "@/components/layout/header/variants"
import type { NavDict } from "@/components/layout/header/types"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { headerOffset, saveCompositionPart, type Composition } from "@/lib/composition"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { VariantCards, VariantSwitcher } from "./variant-picker"

/** Mounts the chosen header variant live over a scrollable dummy page. */
export function HeaderPlayground({
  lang,
  nav,
  copy,
  composition,
  children,
}: {
  lang: Locale
  nav: NavDict
  copy: Dictionary["playground"]
  /** The visitor's saved picks; the header is the one previewed here. */
  composition: Composition
  children: React.ReactNode
}) {
  const [variant, setVariant] = React.useState(composition.header)
  const Header = headerVariants[variant]
  const picker = {
    ids: headerVariantIds,
    variants: copy.headers.variants,
    label: copy.switcherLabel,
    value: variant,
    onChange: (id: HeaderVariant) => {
      setVariant(id)
      saveCompositionPart("header", id)
    },
  }

  return (
    <>
      {/* Keyed so each variant replays its entrance. */}
      <Header key={variant} lang={lang} nav={nav} />

      <main
        id="top"
        className={cn(
          "relative flex-1 transition-[padding] duration-500",
          headerOffset(variant)
        )}
      >
        <section className="relative flex min-h-svh items-center bg-grid">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
          <motion.div
            variants={staggerContainer(0.08, 0.2)}
            initial="hidden"
            animate="visible"
            className="relative mx-auto w-full max-w-6xl px-6 pt-32 pb-24 md:px-8"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs uppercase tracking-widest text-primary"
            >
              {copy.eyebrow}
            </motion.p>
            <motion.h1 variants={fadeUp} className="mt-4 text-display font-semibold">
              {copy.headers.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-muted-foreground">
              {copy.headers.intro}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-12">
              <VariantCards {...picker} current={copy.current} />
            </motion.div>
          </motion.div>
        </section>

        {children}
      </main>

      <VariantSwitcher {...picker} className="fixed right-6 bottom-6 hidden lg:flex" />
    </>
  )
}
