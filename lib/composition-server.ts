import { cookies } from "next/headers"

import { COMPOSITION_COOKIE, parseComposition } from "./composition"

/** The visitor's composition. Reads a cookie, so render callers inside <Suspense>. */
export async function getComposition() {
  return parseComposition((await cookies()).get(COMPOSITION_COOKIE)?.value)
}
