"use client";

import { createContext, use } from "react";
import { formatDate, formatPrice, localize, type Locale } from "@/i18n/config";
import type { ClientDictionary } from "@/i18n/fr/client";

export const I18nContext = createContext<{ locale: Locale; t: ClientDictionary } | null>(null);

export function useI18n() {
  const ctx = use(I18nContext);
  if (!ctx) throw new Error("useI18n hors de I18nContext");
  const { locale, t } = ctx;
  return {
    locale,
    t,
    href: (path: string) => localize(locale, path),
    price: (n: number) => formatPrice(n, locale),
    date: (iso: string, opts?: Intl.DateTimeFormatOptions) => formatDate(iso, locale, opts),
  };
}
