export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sendylhair.com";

// Préfixe un asset de /public avec le basePath (GitHub Pages)
export const asset = (path: string) => `${basePath}${path}`;

export const site = {
  name: "SENDYL Hair",
  tagline: "100% Premium Fiber Hair",
  freeShippingThreshold: 120,
  social: { instagram: "#", tiktok: "#" },
};
