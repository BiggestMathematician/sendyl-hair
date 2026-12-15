export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sendylhair.com";

// Préfixe un asset de /public avec le basePath (GitHub Pages)
export const asset = (path: string) => `${basePath}${path}`;

export const site = {
  name: "SENDYL Hair",
  tagline: "100% Premium Fiber Hair",
  description:
    "SENDYL Hair, perruques en fibre premium et soins capillaires. Des textures naturelles, une pose facile, une allure maîtrisée.",
  freeShippingThreshold: 120,
  currency: "EUR",
  locale: "fr-FR",
  social: { instagram: "#", tiktok: "#" },
};

export const formatPrice = (value: number) =>
  new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency }).format(value);
