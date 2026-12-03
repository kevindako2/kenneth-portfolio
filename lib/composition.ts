// No component imports: the proxy uses this file too. Each variants/index.ts checks its keys against these ids.

/** Every variant id per part of the page, in playground order. */
export const compositionIds = {
  header: ["pill", "island", "corners", "rail", "dock"],
  hero: ["spotlight", "terminal", "kinetic", "orbit", "bento"],
  about: ["timeline", "reveal", "horizontal", "split", "chapters"],
  stack: ["bento", "filter", "marquee", "sphere", "list"],
  work: ["grid", "stack", "list", "carousel", "showcase"],
  contact: ["cta", "form", "chat", "marquee", "card"],
} as const

export type CompositionPart = keyof typeof compositionIds

/** Which variant of each part the home page renders. Drawn at random on the first visit, kept in a cookie. */
export type Composition = { [K in CompositionPart]: (typeof compositionIds)[K][number] }

/** Fallback if the cookie is unavailable (the proxy normally sets one before the page renders). */
export const defaultComposition: Composition = {
  header: "pill",
  hero: "spotlight",
  about: "timeline",
  stack: "bento",
  work: "grid",
  contact: "cta",
}

const parts = Object.keys(compositionIds) as CompositionPart[]

export const COMPOSITION_COOKIE = "composition"
export const COMPOSITION_MAX_AGE = 60 * 60 * 24 * 365

/** Reads `header:pill|hero:spotlight|…`, keeping only known parts with valid ids. */
function readComposition(value: string | undefined): Partial<Composition> {
  const composition: Partial<Record<CompositionPart, string>> = {}
  for (const pair of value?.split("|") ?? []) {
    const [part, id] = pair.split(":")
    if (part in compositionIds && (compositionIds[part as CompositionPart] as readonly string[]).includes(id)) {
      composition[part as CompositionPart] = id
    }
  }
  return composition as Partial<Composition>
}

/** Missing or invalid parts fall back to the default. */
export const parseComposition = (value: string | undefined): Composition => ({
  ...defaultComposition,
  ...readComposition(value),
})

/**
 * Proxy: returns a cookie value when the visitor has none (or an incomplete one),
 * drawing every missing part at random; returns null when the cookie is already complete.
 */
export function completeComposition(value: string | undefined): string | null {
  const known = readComposition(value)
  if (parts.every((part) => part in known)) return null
  const random = Object.fromEntries(
    parts.map((part) => {
      const ids = compositionIds[part]
      return [part, ids[Math.floor(Math.random() * ids.length)]]
    })
  ) as Composition
  return serializeComposition({ ...random, ...known })
}

const serializeComposition = (composition: Composition) =>
  parts.map((part) => `${part}:${composition[part]}`).join("|")

/** Client only: a pick in the playground replaces that part of the visitor's composition. */
export function saveCompositionPart<K extends CompositionPart>(part: K, id: Composition[K]) {
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${COMPOSITION_COOKIE}=`))
    ?.slice(COMPOSITION_COOKIE.length + 1)
  // The proxy's Set-Cookie arrives URL-encoded (`header%3Apill%7C…`).
  const current = raw && decodeURIComponent(raw)
  const next = { ...parseComposition(current), [part]: id }
  document.cookie = `${COMPOSITION_COOKIE}=${serializeComposition(next)}; path=/; max-age=${COMPOSITION_MAX_AGE}; samesite=lax`
}

/** The side rail header sits on the left edge on desktop, so the page shifts right. */
export const headerOffset = (header: Composition["header"]) => (header === "rail" ? "md:pl-20" : undefined)
