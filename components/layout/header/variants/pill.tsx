"use client"

import * as React from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import {
  ScrollProgress,
  ScrollProgressProvider,
} from "@animate-ui/react/primitives/scroll-progress"

import { sectionIds } from "@/content/site"
import { useActiveSection } from "@/hooks/use-active-section"
import { ease, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ContactCta } from "../contact-cta"
import { DesktopNav } from "../desktop-nav"
import { LocaleSwitcher } from "../locale-switcher"
import { Logo } from "../logo"
import { MobileMenu } from "../mobile-menu"
import type { HeaderProps } from "../types"

/**
 * Wide and transparent at the top of the page; past the fold it condenses into
 * a floating glass pill. A cyan hairline tracks reading progress.
 */
export function PillHeader({ lang, nav }: HeaderProps) {
  const active = useActiveSection(sectionIds)
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40))

  return (
    <ScrollProgressProvider global>
      <ScrollProgress
        mode="scaleX"
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-brand shadow-[0_0_12px] shadow-brand"
      />

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4"
      >
        <motion.div
          initial={false}
          animate={{ maxWidth: scrolled ? 920 : 1152 }}
          transition={spring.dialog}
          data-scrolled={scrolled}
          className={cn(
            "flex h-14 w-full items-center justify-between rounded-full border pr-1.5 pl-5",
            "transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
            "border-transparent",
            "data-[scrolled=true]:border-border data-[scrolled=true]:bg-black/60 data-[scrolled=true]:shadow-[0_8px_32px_-8px] data-[scrolled=true]:shadow-brand/15 data-[scrolled=true]:backdrop-blur-xl"
          )}
        >
          <Logo label={nav.backToTop} />
          <DesktopNav nav={nav} active={active} />

          <div className="flex items-center gap-2">
            <LocaleSwitcher lang={lang} label={nav.language} className="hidden md:flex" />
            <ContactCta label={nav.cta} />
            <MobileMenu lang={lang} nav={nav} active={active} />
          </div>
        </motion.div>
      </motion.header>
    </ScrollProgressProvider>
  )
}
