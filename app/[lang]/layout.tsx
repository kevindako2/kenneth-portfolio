import type { Metadata } from "next";
import { AnimateUIProvider } from "@animate-ui/react/provider";

import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { fontVariables } from "../fonts";
import "../globals.css";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    // Absolute URLs for the social image; on Vercel, Next falls back to the production domain.
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
    title: { default: dict.meta.title, template: `%s | Anderson Fachina` },
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      siteName: "Anderson Fachina",
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
    // The image comes from opengraph-image.tsx; X reuses it as the card image.
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${fontVariables} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AnimateUIProvider reducedMotion="user">{children}</AnimateUIProvider>
      </body>
    </html>
  );
}
