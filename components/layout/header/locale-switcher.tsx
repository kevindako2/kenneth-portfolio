"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"

import { rememberLocale } from "@/i18n/client"
import { localeNames, localizePath, locales, type Locale } from "@/i18n/config"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** EN / FR segmented switch. The active pill slides between options. */
export function LocaleSwitcher({
  lang,
  label,
  orientation = "horizontal",
  className,
}: {
  lang: Locale
  label: string
  orientation?: "horizontal" | "vertical"
  className?: string
}) {
  const pathname = usePathname()
  const indicatorId = React.useId()

  return (
    <nav
      aria-label={label}
      className={cn(
        "flex rounded-full border border-border bg-white/5 p-0.5 font-mono text-[0.7rem] uppercase",
        orientation === "vertical" && "flex-col",
        className
      )}
    >
      {locales.map((locale) => {
        const active = locale === lang
        return (
          <Link
            key={locale}
            href={localizePath(pathname, locale)}
            hrefLang={locale}
            lang={locale}
            scroll={false}
            onClick={() => rememberLocale(locale)}
            aria-current={active ? "true" : undefined}
            title={localeNames[locale]}
            className={cn(
              "relative grid size-8 place-items-center rounded-full outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId={indicatorId}
                transition={spring.pop}
                aria-hidden
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <span className="relative">{locale}</span>
          </Link>
        )
      })}
    </nav>
  )
}
