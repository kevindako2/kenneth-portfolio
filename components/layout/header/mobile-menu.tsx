"use client"

import * as React from "react"
import { AnimatePresence, motion, type Variants } from "motion/react"
import { Dialog } from "radix-ui"
import { ArrowUpRight } from "lucide-react"

import { sectionIds, site, type SectionId } from "@/content/site"
import type { Locale } from "@/i18n/config"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { LocaleSwitcher } from "./locale-switcher"
import { Logo } from "./logo"
import type { NavDict } from "./types"

const panel: Variants = {
  closed: { clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" },
  open: {
    clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)",
    transition: { duration: 0.7, ease: ease.inOut },
  },
  exit: {
    clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)",
    transition: { duration: 0.5, ease: ease.inOut, delay: 0.1 },
  },
}

const list: Variants = {
  open: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
}

const item: Variants = {
  closed: { opacity: 0, y: 40, filter: "blur(8px)" },
  open: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: ease.out } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: ease.in } },
}

/**
 * Full-screen menu that wipes open from the toggle button. Radix Dialog handles focus
 * and scroll lock. Place the trigger in a `px-3 pt-3 > h-14 pr-1.5` bar so the wipe
 * origin lines up with it.
 */
export function MobileMenu({
  lang,
  nav,
  active,
  className,
}: {
  lang: Locale
  nav: NavDict
  active: SectionId | null
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  // Scroll lock is active while the dialog is open, so jump to the target only after it unmounts.
  const pendingTarget = React.useRef<string | null>(null)

  const onNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    pendingTarget.current = e.currentTarget.hash.slice(1)
    setOpen(false)
  }

  const onExitComplete = () => {
    const id = pendingTarget.current
    pendingTarget.current = null
    if (!id) return
    if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" })
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    history.replaceState(null, "", `#${id}`)
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <MenuButton open={false} label={nav.openMenu} className={cn("md:hidden", className)} />
      </Dialog.Trigger>

      <AnimatePresence onExitComplete={onExitComplete}>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Content
              asChild
              forceMount
              onCloseAutoFocus={(e) => pendingTarget.current && e.preventDefault()}
            >
              <motion.div
                variants={panel}
                initial="closed"
                animate="open"
                exit="exit"
                className="fixed inset-0 z-[60] flex flex-col bg-background bg-grid md:hidden"
              >
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
                <Dialog.Title className="sr-only">{nav.menuTitle}</Dialog.Title>
                <Dialog.Description className="sr-only">{nav.menuDescription}</Dialog.Description>

                {/* Mirrors the header bar's geometry so the wipe grows from the toggle. */}
                <div className="relative px-3 pt-3">
                  <div className="flex h-14 items-center justify-between pr-1.5 pl-5">
                    <Logo label={nav.backToTop} onClick={onNavigate} />
                    <Dialog.Close asChild>
                      <MenuButton open label={nav.closeMenu} />
                    </Dialog.Close>
                  </div>
                </div>

                <motion.nav
                  aria-label={nav.label}
                  variants={list}
                  className="relative flex flex-1 flex-col justify-center gap-2 px-6"
                >
                  {sectionIds.map((id, i) => (
                    <motion.a
                      key={id}
                      variants={item}
                      href={`#${id}`}
                      onClick={onNavigate}
                      aria-current={active === id ? "location" : undefined}
                      className="group flex items-baseline gap-4 rounded-lg py-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="font-mono text-xs text-primary">0{i + 1}</span>
                      <span
                        className={cn(
                          "text-title font-semibold transition-colors",
                          active === id
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        )}
                      >
                        {nav[id]}
                      </span>
                    </motion.a>
                  ))}
                </motion.nav>

                <motion.div
                  variants={list}
                  className="relative flex flex-wrap items-center justify-between gap-4 px-6 pb-10"
                >
                  <motion.a
                    variants={item}
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {site.email}
                    <ArrowUpRight className="size-4" />
                  </motion.a>
                  <motion.div variants={item}>
                    <LocaleSwitcher lang={lang} label={nav.language} />
                  </motion.div>
                </motion.div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

/** Two bars that morph between a menu and a close icon. */
function MenuButton({
  open,
  label,
  className,
  ...props
}: { open: boolean; label: string } & React.ComponentProps<"button">) {
  const bar = "absolute top-1/2 left-1/2 h-px w-5 -translate-x-1/2 bg-foreground"
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "relative size-11 rounded-full border border-border bg-white/5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    >
      <motion.span
        aria-hidden
        className={bar}
        initial={false}
        animate={open ? { y: 0, rotate: 45 } : { y: -3, rotate: 0 }}
        transition={{ duration: 0.3, ease: ease.out }}
      />
      <motion.span
        aria-hidden
        className={bar}
        initial={false}
        animate={open ? { y: 0, rotate: -45 } : { y: 3, rotate: 0 }}
        transition={{ duration: 0.3, ease: ease.out }}
      />
    </button>
  )
}
