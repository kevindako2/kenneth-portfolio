"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { LiveDot } from "@/components/common/live-dot"
import { sectionIds } from "@/content/site"
import { useActiveSection } from "@/hooks/use-active-section"
import { ease, spring } from "@/lib/motion"
import { ContactCta } from "../contact-cta"
import { DesktopNav } from "../desktop-nav"
import { LocaleSwitcher } from "../locale-switcher"
import { Logo } from "../logo"
import { MobileMenu } from "../mobile-menu"
import type { HeaderProps } from "../types"

const swap = {
  initial: { opacity: 0, filter: "blur(4px)" },
  animate: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.3, delay: 0.12 } },
  exit: { opacity: 0, filter: "blur(4px)", transition: { duration: 0.1 } },
}

/**
 * A black capsule that reads out the current section. On hover, focus or click it
 * morphs (shared layout animation) into the full navigation.
 */
export function IslandHeader({ lang, nav }: HeaderProps) {
  const active = useActiveSection(sectionIds)
  const [expanded, setExpanded] = React.useState(false)
  const islandRef = React.useRef<HTMLDivElement>(null)

  const label = active ? nav[active] : nav.top
  const index = active ? sectionIds.indexOf(active) + 1 : 0

  const expandFromKeyboard = () => {
    setExpanded(true)
    // The trigger unmounts when expanded; hand focus to the first link.
    requestAnimationFrame(() => islandRef.current?.querySelector("a")?.focus())
  }

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: ease.out, delay: 0.1 }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4"
    >
      {/* Mobile: compact island + menu trigger, matching the menu's wipe origin. */}
      <div className="flex h-14 w-full items-center justify-between pr-1.5 pl-2 md:hidden">
        <div className="pointer-events-auto flex h-11 items-center gap-3 rounded-full border border-border bg-black px-4">
          <LiveDot />
          <SectionLabel index={index} label={label} />
        </div>
        <MobileMenu lang={lang} nav={nav} active={active} className="pointer-events-auto" />
      </div>

      <motion.div
        ref={islandRef}
        layout
        transition={spring.dialog}
        style={{ borderRadius: 32 }}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocus={() => setExpanded(true)}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
        }}
        onKeyDown={(e) => e.key === "Escape" && setExpanded(false)}
        className="pointer-events-auto hidden overflow-hidden border border-border bg-black shadow-[0_12px_40px_-12px] shadow-brand/30 md:block"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {expanded ? (
            <motion.div
              key="full"
              {...swap}
              className="flex h-14 items-center gap-3 pr-1.5 pl-5"
            >
              <Logo label={nav.backToTop} />
              <DesktopNav nav={nav} active={active} />
              <LocaleSwitcher lang={lang} label={nav.language} />
              <ContactCta label={nav.cta} />
            </motion.div>
          ) : (
            <motion.button
              key="compact"
              type="button"
              {...swap}
              onClick={expandFromKeyboard}
              aria-expanded={false}
              aria-label={nav.menuTitle}
              className="flex h-11 items-center gap-3 px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <LiveDot />
              <SectionLabel index={index} label={label} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  )
}

/** Section number + name; the name slides vertically when the section changes. */
function SectionLabel({ index, label }: { index: number; label: string }) {
  return (
    <span className="flex items-center gap-2 text-sm">
      <span className="font-mono text-xs text-muted-foreground">0{index}</span>
      <span className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={label}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: ease.out }}
            className="block whitespace-nowrap"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  )
}
