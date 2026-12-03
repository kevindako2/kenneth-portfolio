import type { Metadata } from "next";
import { Suspense } from "react";

import { SectionPlayground } from "@/components/playground/section-playground";
import { PlaceholderSections } from "@/components/sections/placeholder-sections";
import { getDictionary, getLocale } from "@/i18n/server";
import { getComposition } from "@/lib/composition-server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.playground.stack.metaTitle, robots: { index: false } };
}

export default function StackPlaygroundPage() {
  // The saved composition comes from a cookie, so the playground renders at request time.
  return (
    <Suspense>
      <StackPlaygroundContent />
    </Suspense>
  );
}

async function StackPlaygroundContent() {
  const [dict, lang, composition] = await Promise.all([getDictionary(), getLocale(), getComposition()]);

  return (
    <SectionPlayground
      composition={composition}
      kind="stack"
      lang={lang}
      nav={dict.nav}
      dict={{ about: dict.about, hero: dict.hero, stack: dict.stack, work: dict.work, contact: dict.contact, playground: dict.playground }}
    >
      <PlaceholderSections nav={dict.nav} step={dict.placeholder.step} ids={["work", "contact"]} />
    </SectionPlayground>
  );
}
