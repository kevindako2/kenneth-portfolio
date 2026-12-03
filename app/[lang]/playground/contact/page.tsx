import type { Metadata } from "next";
import { Suspense } from "react";

import { SectionPlayground } from "@/components/playground/section-playground";
import { getDictionary, getLocale } from "@/i18n/server";
import { getComposition } from "@/lib/composition-server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.playground.contact.metaTitle, robots: { index: false } };
}

export default function ContactPlaygroundPage() {
  // The saved composition comes from a cookie, so the playground renders at request time.
  return (
    <Suspense>
      <ContactPlaygroundContent />
    </Suspense>
  );
}

async function ContactPlaygroundContent() {
  const [dict, lang, composition] = await Promise.all([getDictionary(), getLocale(), getComposition()]);

  return (
    <SectionPlayground
      composition={composition}
      kind="contact"
      lang={lang}
      nav={dict.nav}
      dict={{
        about: dict.about,
        hero: dict.hero,
        stack: dict.stack,
        work: dict.work,
        contact: dict.contact,
        playground: dict.playground,
      }}
    >
      {/* Contact is the last section; leave room above the floating switcher. */}
      <div className="h-24" />
    </SectionPlayground>
  );
}
