"use client"

import { motion, useScroll, useSpring } from "motion/react"

import { sectionIds } from "@/content/site"
import { useActiveSection } from "@/hooks/use-active-section"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { LocaleSwitcher } from "../locale-switcher"
import { Logo } from "../logo"
import { MobileMenu } from "../mobile-menu"
import type { HeaderProps } from "../types"

/**
 * A fixed vertical rail on the left: monogram, numbered section stops threaded on a
 * progress track, and the language switch. Labels slide out on hover.
 * Content beside it needs `md:pl-20`.
 */
export function RailHeader({ lang, nav }: HeaderProps) {
  const active = useActiveSection(sectionIds)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })

  return (
    <>
      {/* Mobile: plain top bar. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:hidden">
        <div className="flex h-14 items-center justify-between pr-1.5 pl-5">
          <Logo label={nav.backToTop} className="pointer-events-auto" />
          <MobileMenu lang={lang} nav={nav} active={active} className="pointer-events-auto" />
        </div>
      </header>

      <motion.header
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.1 }}
        className="fixed inset-y-0 left-0 z-50 hidden w-20 flex-col items-center justify-between border-r border-border bg-black/70 py-6 backdrop-blur-xl md:flex"
      >
        <a
          href="#top"
          aria-label={`anderson.fachina, ${nav.backToTop}`}
          className="grid size-11 place-items-center rounded-full border border-border font-mono text-sm outline-none transition-colors hover:border-brand focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span aria-hidden>
            a<span className="text-brand">.</span>f
          </span>
        </a>

        <nav aria-label={nav.label} className="relative flex flex-col items-center gap-8 py-2">
          <span aria-hidden className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-top bg-brand shadow-[0_0_8px] shadow-brand"
          />

          {sectionIds.map((id, i) => {
            const isActive = active === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                aria-label={nav[id]}
                className={cn(
                  "group relative grid size-9 place-items-center rounded-full border bg-black font-mono text-[0.65rem] outline-none transition-[color,border-color,box-shadow] duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
                  isActive
                    ? "border-brand text-brand shadow-[0_0_16px_-2px] shadow-brand/60"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                <span aria-hidden>0{i + 1}</span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-full ml-4 -translate-x-2 rounded-full border border-border bg-black px-3 py-1 font-sans text-xs whitespace-nowrap text-foreground opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  {nav[id]}
                </span>
              </a>
            )
          })}
        </nav>

        <LocaleSwitcher lang={lang} label={nav.language} orientation="vertical" />
      </motion.header>
    </>
  )
}
