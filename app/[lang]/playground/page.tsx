import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.playground.index.metaTitle, robots: { index: false } };
}

const playgrounds = ["headers", "heroes", "about", "stack", "work", "contact"] as const;

export default async function PlaygroundIndex() {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  const copy = dict.playground;

  return (
    <main className="relative flex flex-1 items-center bg-grid">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{copy.eyebrow}</p>
        <h1 className="mt-4 text-display font-semibold">{copy.index.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{copy.index.intro}</p>

        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {playgrounds.map((id, i) => (
            <li key={id}>
              <Link
                href={`/${lang}/playground/${id}`}
                className="group relative flex h-full flex-col gap-3 rounded-3xl border border-border bg-surface/60 p-8 outline-none backdrop-blur transition-colors duration-300 hover:border-brand/50 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex items-center justify-between font-mono text-xs text-primary">
                  0{i + 1}
                  <ArrowUpRight className="size-5 text-muted-foreground transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </span>
                <span className="text-title font-semibold">{copy.index.sections[id].name}</span>
                <span className="text-muted-foreground">{copy.index.sections[id].description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
