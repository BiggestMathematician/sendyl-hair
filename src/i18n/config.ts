export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const intlLocale: Record<Locale, string> = { fr: "fr-FR", en: "en-GB" };
export const ogLocale: Record<Locale, string> = { fr: "fr_FR", en: "en_GB" };

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

// Préfixe un chemin interne par la langue : "/perruques/" -> "/en/perruques/"
export const localize = (locale: Locale, path: string) => `/${locale}${path === "/" ? "/" : path}`;

// Retire la langue d'un pathname (basePath déjà retiré par Next)
export const stripLocale = (pathname: string) => pathname.replace(/^\/(fr|en)(?=\/|$)/, "") || "/";

export const formatPrice = (value: number, locale: Locale) =>
  new Intl.NumberFormat(intlLocale[locale], { style: "currency", currency: "EUR" }).format(value);

export const formatDate = (iso: string, locale: Locale, opts: Intl.DateTimeFormatOptions = { dateStyle: "long" }) =>
  new Intl.DateTimeFormat(intlLocale[locale], opts).format(new Date(iso));
