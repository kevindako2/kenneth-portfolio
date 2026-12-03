import { NextResponse, type NextRequest } from "next/server"

import { defaultLocale, hasLocale, LOCALE_COOKIE, locales, type Locale } from "@/i18n/config"
import { COMPOSITION_COOKIE, COMPOSITION_MAX_AGE, completeComposition } from "@/lib/composition"

/** Saved choice first, then the browser's Accept-Language ranking, then the default. */
function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value
  if (saved && hasLocale(saved)) return saved

  const ranked = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=")
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)

  return ranked.map((r) => r.lang).find(hasLocale) ?? defaultLocale
}

export function proxy(request: NextRequest) {
  // First visit (or a stale cookie): draw a random composition and pass it to this render too.
  const composition = completeComposition(request.cookies.get(COMPOSITION_COOKIE)?.value)
  if (composition) request.cookies.set(COMPOSITION_COOKIE, composition)

  const { pathname } = request.nextUrl
  const hasLocalePrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  )

  let response: NextResponse
  if (hasLocalePrefix) {
    response = NextResponse.next({ request: { headers: request.headers } })
  } else {
    request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`
    response = NextResponse.redirect(request.nextUrl)
  }

  // Keep the draw so the visitor sees the same page next time.
  if (composition) {
    response.cookies.set(COMPOSITION_COOKIE, composition, {
      path: "/",
      maxAge: COMPOSITION_MAX_AGE,
      sameSite: "lax",
    })
  }
  return response
}

export const config = {
  // Skip Next internals, generated app icons and any path with a file extension (images…).
  matcher: ["/((?!_next|_vercel|icon|apple-icon|.*\\..*).*)"],
}
