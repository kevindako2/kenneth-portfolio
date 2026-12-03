"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { BriefcaseBusiness, House, Layers, Mail, User, type LucideIcon } from "lucide-react"

import { sectionIds, type SectionId } from "@/content/site"
import { rememberLocale } from "@/i18n/client"
import { localeNames, localizePath, locales } from "@/i18n/config"
import { useActiveSection } from "@/hooks/use-active-section"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { Logo } from "../logo"
import type { HeaderProps } from "../types"

const MotionLink = motion.create(Link)

const icons: Record<SectionId | "top", LucideIcon> = {
  top: House,
  about: User,
  stack: Layers,
  work: BriefcaseBusiness,
  contact: Mail,
}

/** Bottom dock. Items magnify by distance to the cursor; tooltips name each stop. */
export function DockHeader({ lang, nav }: HeaderProps) {
  const active = useActiveSection(sectionIds)
  const pathname = usePathname()
  const mouseX = useMotionValue(Infinity)
  const otherLocale = locales.find((l) => l !== lang) ?? lang

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="pointer-events-none fixed top-0 left-0 z-50 px-3 pt-3 md:pt-4"
      >
        <div className="flex h-14 items-center pl-5">
          <Logo label={nav.backToTop} className="pointer-events-auto" />
        </div>
      </motion.header>

      <motion.nav
        aria-label={nav.label}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.25 }}
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3"
      >
        <div
          onMouseMove={(e) => mouseX.set(e.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="pointer-events-auto flex h-16 items-end gap-2 rounded-2xl border border-border bg-black/70 px-2 pb-2.5 shadow-[0_12px_40px_-12px] shadow-brand/30 backdrop-blur-xl"
        >
          {(["top", ...sectionIds] as const).map((id) => {
            const Icon = icons[id]
            return (
              <DockItem
                key={id}
                mouseX={mouseX}
                href={`#${id}`}
                label={nav[id]}
                active={active === id}
              >
                <Icon className="size-[45%]" strokeWidth={1.75} />
              </DockItem>
            )
          })}

          <span aria-hidden className="mx-1 h-8 w-px self-center bg-border" />

          <DockItem
            mouseX={mouseX}
            href={localizePath(pathname, otherLocale)}
            label={localeNames[otherLocale]}
            hrefLang={otherLocale}
            scroll={false}
            onClick={() => rememberLocale(otherLocale)}
          >
            <span className="font-mono text-xs uppercase">{otherLocale}</span>
          </DockItem>
        </div>
      </motion.nav>
    </>
  )
}

function DockItem({
  mouseX,
  label,
  active = false,
  children,
  ...props
}: {
  mouseX: MotionValue<number>
  label: string
  active?: boolean
  children: React.ReactNode
} & Pick<React.ComponentProps<typeof Link>, "href" | "hrefLang" | "scroll" | "onClick">) {
  const ref = React.useRef<HTMLAnchorElement>(null)
  const [hovered, setHovered] = React.useState(false)

  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect()
    return bounds ? x - bounds.left - bounds.width / 2 : Infinity
  })
  const size = useSpring(useTransform(distance, [-140, 0, 140], [44, 64, 44]), {
    mass: 0.1,
    stiffness: 200,
    damping: 14,
  })

  return (
    <MotionLink
      ref={ref}
      {...props}
      aria-label={label}
      aria-current={active ? "location" : undefined}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn(
        "relative grid place-items-center rounded-xl border outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
        active
          ? "border-brand/50 bg-brand-muted text-brand"
          : "border-border bg-white/5 text-muted-foreground hover:text-foreground"
      )}
    >
      {children}
      <AnimatePresence>
        {hovered && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute bottom-full left-1/2 mb-3 rounded-md border border-border bg-black px-2 py-1 text-xs whitespace-nowrap text-foreground"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      {active && (
        <motion.span
          layoutId="dock-active-dot"
          aria-hidden
          className="absolute -bottom-2 size-1 rounded-full bg-brand"
        />
      )}
    </MotionLink>
  )
}
