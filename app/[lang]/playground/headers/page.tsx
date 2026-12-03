import type { Metadata } from "next";
import { Suspense } from "react";

import { HeaderPlayground } from "@/components/playground/header-playground";
import { PlaceholderSections } from "@/components/sections/placeholder-sections";
import { getDictionary, getLocale } from "@/i18n/server";
import { getComposition } from "@/lib/composition-server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.playground.headers.metaTitle, robots: { index: false } };
}

export default function HeaderPlaygroundPage() {
  // The saved composition comes from a cookie, so the playground renders at request time.
  return (
    <Suspense>
      <HeaderPlaygroundContent />
    </Suspense>
  );
}

async function HeaderPlaygroundContent() {
  const [dict, lang, composition] = await Promise.all([getDictionary(), getLocale(), getComposition()]);

  return (
    <HeaderPlayground composition={composition} lang={lang} nav={dict.nav} copy={dict.playground}>
      <PlaceholderSections nav={dict.nav} step={dict.placeholder.step} />
    </HeaderPlayground>
  );
}
