import type { Metadata } from "next";

import { defaultLocale } from "@/i18n/config";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Anderson Fachina",
};

// Rendered for unmatched URLs; it bypasses the [lang] layout, so it ships in both languages.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} dark h-full antialiased`}>
      <body className="relative flex min-h-full flex-col items-center justify-center gap-6 bg-grid px-6 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />
        <p className="relative font-mono text-xs uppercase tracking-widest text-primary">404</p>
        <h1 className="relative text-title font-semibold">
          Page not found
          <span lang="fr" className="block text-muted-foreground">
            Page introuvable
          </span>
        </h1>
        <a
          href={`/${defaultLocale}`}
          className="relative font-mono text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
        >
          anderson<span className="text-brand">.</span>fachina
        </a>
      </body>
    </html>
  );
}
