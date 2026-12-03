export const locales = ["en", "fr"] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "en"

/** Remembers an explicit language choice so the proxy honors it over Accept-Language. */
export const LOCALE_COOKIE = "NEXT_LOCALE"

export const localeNames: Record<Locale, string> = { en: "English", fr: "Français" }

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)

const localeSegment = new RegExp(`^/(${locales.join("|")})(?=/|$)`)

/** Swaps the locale segment of a pathname: `/en/playground` → `/fr/playground`. */
export const localizePath = (pathname: string, locale: Locale) =>
  localeSegment.test(pathname) ? pathname.replace(localeSegment, `/${locale}`) : `/${locale}${pathname}`
