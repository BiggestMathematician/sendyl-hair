import fr from "@/i18n/fr";
import en from "@/i18n/en";
import { formatDate, formatPrice, isLocale, localize, type Locale } from "@/i18n/config";
import { notFound } from "next/navigation";
import type { Dictionary } from "@/i18n/fr";

const dictionaries: Record<Locale, Dictionary> = { fr, en };

// Outils de traduction côté serveur, à partir du paramètre de route
export async function getI18n(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return {
    locale,
    t: dictionaries[locale],
    href: (path: string) => localize(locale, path),
    price: (n: number) => formatPrice(n, locale),
    date: (iso: string, opts?: Intl.DateTimeFormatOptions) => formatDate(iso, locale, opts),
  };
}

// Métadonnées alternates : canonique et hreflang pour chaque langue
export const alternates = (locale: Locale, path: string) => ({
  canonical: localize(locale, path),
  languages: { fr: localize("fr", path), en: localize("en", path), "x-default": localize("fr", path) },
});
