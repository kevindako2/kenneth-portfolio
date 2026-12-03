import type { Metadata } from "next";
import { Suspense } from "react";

import { HeroPlayground } from "@/components/playground/hero-playground";
import { PlaceholderSections } from "@/components/sections/placeholder-sections";
import { getDictionary, getLocale } from "@/i18n/server";
import { getComposition } from "@/lib/composition-server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.playground.heroes.metaTitle, robots: { index: false } };
}

export default function HeroPlaygroundPage() {
  // The saved composition comes from a cookie, so the playground renders at request time.
  return (
    <Suspense>
      <HeroPlaygroundContent />
    </Suspense>
  );
}

async function HeroPlaygroundContent() {
  const [dict, lang, composition] = await Promise.all([getDictionary(), getLocale(), getComposition()]);

  return (
    <HeroPlayground composition={composition} lang={lang} nav={dict.nav} hero={dict.hero} copy={dict.playground}>
      <PlaceholderSections nav={dict.nav} step={dict.placeholder.step} />
    </HeroPlayground>
  );
}
