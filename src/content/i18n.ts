export const locales = ["it", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "it";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A string in both languages. */
export type L = { it: string; en: string };

export const tr = (value: L, lang: Locale) => value[lang];
