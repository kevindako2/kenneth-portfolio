import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries/en"

export type NavDict = Dictionary["nav"]

/** Every header variant takes the same props so they are interchangeable. */
export type HeaderProps = { lang: Locale; nav: NavDict }
