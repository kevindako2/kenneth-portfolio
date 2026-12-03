import { Suspense } from "react";

import { headerVariants } from "@/components/layout/header/variants";
import { aboutVariants } from "@/components/sections/about/variants";
import { contactVariants } from "@/components/sections/contact/variants";
import { heroVariants } from "@/components/sections/hero/variants";
import { stackVariants } from "@/components/sections/stack/variants";
import { workVariants } from "@/components/sections/work/variants";
import { getDictionary, getLocale } from "@/i18n/server";
import { headerOffset } from "@/lib/composition";
import { getComposition } from "@/lib/composition-server";
import { cn } from "@/lib/utils";

export default function Home() {
  // The composition comes from a cookie, so it renders at request time and streams in the same response.
  return (
    <Suspense>
      <ComposedHome />
    </Suspense>
  );
}

/** Renders the variants the visitor picked in /playground (defaults otherwise). */
async function ComposedHome() {
  const [dict, lang, composition] = await Promise.all([getDictionary(), getLocale(), getComposition()]);
  const Header = headerVariants[composition.header];
  const Hero = heroVariants[composition.hero];
  const About = aboutVariants[composition.about];
  const Stack = stackVariants[composition.stack];
  const Work = workVariants[composition.work];
  const Contact = contactVariants[composition.contact];

  return (
    <>
      <Header lang={lang} nav={dict.nav} />
      <main id="top" className={cn("relative flex-1", headerOffset(composition.header))}>
        <Hero copy={dict.hero} />
        <About copy={dict.about} statLabels={dict.hero.stats} />
        <Stack copy={dict.stack} />
        <Work copy={dict.work} />
        <Contact copy={dict.contact} available={dict.hero.available} />
      </main>
    </>
  );
}
