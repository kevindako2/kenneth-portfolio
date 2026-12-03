import { lang } from "next/root-params"
import { notFound } from "next/navigation"

import { hasLocale, type Locale } from "./config"

// Dictionaries load on the server only; Client Components receive the slices they need as props.
const dictionaries = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  fr: () => import("./dictionaries/fr").then((m) => m.default),
}

export async function getLocale(): Promise<Locale> {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return locale
}

export async function getDictionary() {
  return dictionaries[await getLocale()]()
}
