import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Geist, JetBrains_Mono } from "next/font/google";
import { hasLocale, locales, tr } from "@/content/i18n";
import { profile } from "@/content/profile";
import { ui } from "@/content/site";
import "../globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0c0d0f",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = tr(ui.meta.title, lang);
  const description = tr(ui.meta.description, lang);
  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description,
    authors: [{ name: profile.name, url: profile.linkedin }],
    robots: profile.indexable ? undefined : { index: false, follow: false },
    alternates: {
      canonical: `/${lang}`,
      languages: { it: "/it", en: "/en", "x-default": "/it" },
    },
    openGraph: {
      type: "profile",
      title,
      description,
      url: `/${lang}`,
      siteName: profile.name,
      locale: lang === "it" ? "it_IT" : "en_US",
      firstName: profile.firstName,
      lastName: profile.lastName,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
