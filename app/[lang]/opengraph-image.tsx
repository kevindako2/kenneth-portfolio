import { ImageResponse } from "next/og"

import { site } from "@/content/site"
import { hasLocale, defaultLocale, type Locale } from "@/i18n/config"
import en from "@/i18n/dictionaries/en"
import fr from "@/i18n/dictionaries/fr"
import { og } from "@/lib/og"

// Imported directly: image routes render outside the page tree, so no root-params helpers.
const dictionaries = { en, fr }

const size = { width: 1200, height: 630 }

export async function generateImageMetadata({ params }: { params: { lang: string } }) {
  const lang: Locale = hasLocale(params.lang) ? params.lang : defaultLocale
  return [{ id: "card", alt: dictionaries[lang].meta.imageAlt, size, contentType: "image/png" }]
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = dictionaries[hasLocale(lang) ? lang : defaultLocale]

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: og.background,
          backgroundImage: `linear-gradient(to right, ${og.grid} 1px, transparent 1px), linear-gradient(to bottom, ${og.grid} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          color: og.foreground,
          position: "relative",
        }}
      >
        {/* Cyan glow from the top, like bg-brand-glow. */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: "radial-gradient(60% 55% at 50% 0%, rgba(51, 188, 219, 0.22), transparent 70%)",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ display: "flex" }}>
            <span>{site.logo.first}</span>
            <span style={{ color: og.brand }}>.</span>
            <span style={{ color: og.muted }}>{site.logo.last}</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 22px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              borderRadius: 999,
              color: og.muted,
              fontSize: 24,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: og.brand }} />
            {dict.hero.available}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 40, color: og.brand }}>{dict.hero.roles[0]}</div>
          <div style={{ display: "flex", gap: 32, marginTop: 8, fontSize: 130, letterSpacing: "-0.04em", lineHeight: 1.1 }}>
            <span>Anderson</span>
            <span
              style={{
                backgroundImage: `linear-gradient(110deg, ${og.brand} 15%, ${og.brandLight} 90%)`,
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              FACHINA
            </span>
          </div>
          <div style={{ display: "flex", marginTop: 28, maxWidth: 920, fontSize: 32, lineHeight: 1.4, color: og.muted }}>
            {dict.hero.tagline}
          </div>
        </div>
      </div>
    ),
    size
  )
}
