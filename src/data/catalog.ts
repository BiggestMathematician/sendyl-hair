import type { Bundle, Collection, Product, PromoCode, Review, ShippingMethod } from "@/lib/types";

// PLACEHOLDERS — à remplacer depuis l'administration (Payload CMS)

const care = [
  "Démêlez de la pointe vers la racine avec une brosse à picots larges.",
  "Lavez à l'eau tiède toutes les 10 à 15 utilisations avec un shampoing doux.",
  "Séchez à l'air libre sur un support, jamais au sèche-cheveux chaud.",
  "Coiffage à chaud possible jusqu'à 150 °C avec un protecteur thermique.",
];

const wigSpecs = (density: string, cap: string, lace: string) => [
  { label: "Fibre", value: "Fibre premium résistante à la chaleur" },
  { label: "Densité", value: density },
  { label: "Bonnet", value: cap },
  { label: "Lace", value: lace },
  { label: "Coiffage", value: "Jusqu'à 150 °C" },
];

const v = (tone: string, name: string, count = 3) =>
  Array.from({ length: count }, (_, i) => ({
    src: `${tone}-${["a", "b", "c", "d"][i]}`,
    alt: `Visuel provisoire du modèle ${name}, vue ${i + 1}`,
    tone,
  }));

export const collections: Collection[] = [
  { slug: "lisses", name: "Lisses", description: "Des longueurs fluides et un tombé miroir.", tone: "noir" },
  { slug: "body-wave", name: "Body Wave", description: "Une ondulation ample, souple et lumineuse.", tone: "mocha" },
  { slug: "ondulees", name: "Ondulées", description: "Des vagues naturelles au mouvement maîtrisé.", tone: "chocolat" },
  { slug: "bouclees", name: "Bouclées", description: "Des boucles définies, pleines de volume.", tone: "miel" },
  { slug: "coily", name: "Coily", description: "La texture afro sublimée, dense et légère.", tone: "espresso" },
];

export const products: Product[] = [
  {
    id: "p01", slug: "amara-body-wave-22", name: "Amara", category: "perruque", collection: "body-wave",
    price: 189, shortDescription: "Body wave 22\" · Lace frontale HD",
    description: "Une ondulation ample et souple, une lace HD qui se fond sur toutes les carnations. Amara offre un mouvement naturel dès la pose.",
    visuals: v("noir", "Amara", 4), lengthInches: 22, color: "Noir naturel", colorHex: "#1c1714",
    texture: "body-wave", wigType: "lace-front", laceType: "hd", density: "180 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("180 %", "Moyen ajustable (55 cm)", "Frontale HD 13x4"), care, stock: 14,
    bestSeller: true, featured: true, complementary: ["c01", "c03", "c04"], publishedAt: "2026-09-02",
  },
  {
    id: "p02", slug: "nyla-lisse-26", name: "Nyla", category: "perruque", collection: "lisses",
    price: 179, shortDescription: "Lisse 26\" · Lace frontale transparente",
    description: "Un lisse miroir, léger et fluide. Nyla capte la lumière et retombe avec une précision impeccable.",
    visuals: v("chocolat", "Nyla"), lengthInches: 26, color: "Brun chocolat", colorHex: "#4a2e20",
    texture: "lisse", wigType: "lace-front", laceType: "transparente", density: "180 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("180 %", "Moyen ajustable (55 cm)", "Frontale transparente 13x4"), care, stock: 9,
    isNew: true, complementary: ["c01", "c02", "c05"], publishedAt: "2026-12-01",
  },
  {
    id: "p03", slug: "celeste-bouclee-18", name: "Céleste", category: "perruque", collection: "bouclees",
    price: 169, compareAtPrice: 199, shortDescription: "Bouclée 18\" · Glueless prête à porter",
    description: "Des boucles généreuses et définies, une pose sans colle en quelques minutes. Céleste conjugue volume et légèreté.",
    visuals: v("miel", "Céleste", 4), lengthInches: 18, color: "Miel caramel", colorHex: "#b07a43",
    texture: "bouclee", wigType: "glueless", laceType: "hd", density: "200 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("200 %", "Moyen ajustable (55 cm)", "Glueless HD 5x5"), care, stock: 4,
    bestSeller: true, featured: true, complementary: ["c03", "c01", "c06"], publishedAt: "2026-07-18",
  },
  {
    id: "p04", slug: "ines-bob-lisse-12", name: "Inès", category: "perruque", collection: "lisses",
    price: 119, shortDescription: "Bob lisse 12\" · Closure 5x5",
    description: "Un carré net et graphique, au tombé parfait. Inès est l'allure courte, intemporelle et facile.",
    visuals: v("noir", "Inès"), lengthInches: 12, color: "Noir naturel", colorHex: "#1c1714",
    texture: "lisse", wigType: "closure", laceType: "transparente", density: "150 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("150 %", "Moyen ajustable (55 cm)", "Closure transparente 5x5"), care, stock: 22,
    bestSeller: true, complementary: ["c02", "c05"], publishedAt: "2026-05-10",
  },
  {
    id: "p05", slug: "zola-coily-16", name: "Zola", category: "perruque", collection: "coily",
    price: 99, shortDescription: "Coily 16\" · Headband sans lace",
    description: "Une texture coily dense et aérienne, à porter en quelques secondes grâce à son bandeau intégré.",
    visuals: v("espresso", "Zola"), lengthInches: 16, color: "Noir naturel", colorHex: "#1c1714",
    texture: "coily", wigType: "headband", laceType: "aucune", density: "200 %", capSize: "Universel",
    specs: wigSpecs("200 %", "Universel ajustable", "Sans lace, bandeau intégré"), care, stock: 18,
    isNew: true, complementary: ["c03", "c06"], publishedAt: "2026-11-24",
  },
  {
    id: "p06", slug: "maelys-ondulee-24", name: "Maëlys", category: "perruque", collection: "ondulees",
    price: 229, shortDescription: "Ondulée 24\" · Full lace HD · Ombré mocha",
    description: "Un ombré mocha travaillé à la main, des vagues naturelles et une full lace HD pour toutes les coiffures.",
    visuals: v("mocha", "Maëlys", 4), lengthInches: 24, color: "Ombré mocha", colorHex: "#8a5f45",
    texture: "ondulee", wigType: "full-lace", laceType: "hd", density: "180 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("180 %", "Moyen ajustable (55 cm)", "Full lace HD"), care, stock: 6,
    featured: true, complementary: ["c01", "c03", "c04"], publishedAt: "2026-10-12",
  },
  {
    id: "p07", slug: "kenza-lisse-30", name: "Kenza", category: "perruque", collection: "lisses",
    price: 219, shortDescription: "Lisse 30\" · Lace frontale HD · Cuivré",
    description: "Une longueur spectaculaire, un cuivré chaud et lumineux. Kenza est pensée pour les grandes occasions.",
    visuals: v("cuivre", "Kenza", 4), lengthInches: 30, color: "Cuivré", colorHex: "#9a4a26",
    texture: "lisse", wigType: "lace-front", laceType: "hd", density: "200 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("200 %", "Moyen ajustable (55 cm)", "Frontale HD 13x4"), care, stock: 3,
    isNew: true, featured: true, complementary: ["c01", "c02", "c04"], publishedAt: "2026-12-08",
  },
  {
    id: "p08", slug: "aicha-deep-wave-20", name: "Aïcha", category: "perruque", collection: "bouclees",
    price: 179, shortDescription: "Deep wave 20\" · Glueless · Châtain",
    description: "Des ondulations profondes et rebondies dans un châtain doux. Aïcha se pose sans colle, en toute simplicité.",
    visuals: v("chatain", "Aïcha"), lengthInches: 20, color: "Châtain", colorHex: "#5e3b26",
    texture: "bouclee", wigType: "glueless", laceType: "transparente", density: "180 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("180 %", "Moyen ajustable (55 cm)", "Glueless transparente 5x5"), care, stock: 0,
    complementary: ["c03", "c01"], publishedAt: "2026-06-21",
  },
  {
    id: "p09", slug: "lina-bob-body-wave-14", name: "Lina", category: "perruque", collection: "body-wave",
    price: 129, compareAtPrice: 149, shortDescription: "Bob body wave 14\" · Closure · Blond miel",
    description: "Un carré ondulé lumineux, blond miel aux reflets dorés. Lina apporte douceur et éclat au quotidien.",
    visuals: v("miel", "Lina"), lengthInches: 14, color: "Blond miel", colorHex: "#c3914f",
    texture: "body-wave", wigType: "closure", laceType: "hd", density: "150 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("150 %", "Moyen ajustable (55 cm)", "Closure HD 5x5"), care, stock: 11,
    bestSeller: true, complementary: ["c01", "c02"], publishedAt: "2026-08-14",
  },
  {
    id: "p10", slug: "sora-ondulee-28", name: "Sora", category: "perruque", collection: "ondulees",
    price: 249, shortDescription: "Ondulée 28\" · Full lace HD · Espresso",
    description: "Notre modèle signature : une full lace HD, des vagues longues et un espresso profond aux reflets chauds.",
    visuals: v("espresso", "Sora", 4), lengthInches: 28, color: "Espresso", colorHex: "#2f1d14",
    texture: "ondulee", wigType: "full-lace", laceType: "hd", density: "200 %", capSize: "Moyen (55 cm)",
    specs: wigSpecs("200 %", "Moyen ajustable (55 cm)", "Full lace HD"), care, stock: 7,
    featured: true, bestSeller: true, complementary: ["c04", "c01", "c03"], publishedAt: "2026-04-03",
  },
  {
    id: "c01", slug: "brume-demelante-soyeuse", name: "Brume démêlante soyeuse", category: "soin", collection: "soins",
    price: 24, shortDescription: "250 ml · Démêle et protège",
    description: "Une brume légère qui démêle instantanément les fibres, limite les frisottis et préserve l'éclat.",
    visuals: v("sable", "Brume démêlante", 2), color: "—", colorHex: "#e6d8c6", volume: "250 ml",
    specs: [{ label: "Contenance", value: "250 ml" }, { label: "Usage", value: "Avant chaque coiffage" }],
    care: ["Vaporiser à 20 cm sur fibres sèches.", "Démêler de la pointe vers la racine."], stock: 40,
    bestSeller: true, complementary: ["c05", "c02"], publishedAt: "2026-03-01",
  },
  {
    id: "c02", slug: "shampoing-doux-fibres", name: "Shampoing doux fibres", category: "soin", collection: "soins",
    price: 19, shortDescription: "300 ml · Sans sulfates",
    description: "Un nettoyage délicat formulé pour les fibres premium, sans sulfates ni alourdissement.",
    visuals: v("ivoire", "Shampoing doux", 2), color: "—", colorHex: "#f1e8dc", volume: "300 ml",
    specs: [{ label: "Contenance", value: "300 ml" }, { label: "Formule", value: "Sans sulfates" }],
    care: ["Diluer une noisette dans un bain d'eau tiède.", "Rincer sans frotter."], stock: 35,
    complementary: ["c01", "c03"], publishedAt: "2026-03-01",
  },
  {
    id: "c03", slug: "serum-brillance", name: "Sérum brillance", category: "soin", collection: "soins",
    price: 22, shortDescription: "50 ml · Éclat et anti-frisottis",
    description: "Quelques gouttes pour raviver l'éclat, discipliner les pointes et redonner du mouvement.",
    visuals: v("mocha", "Sérum brillance", 2), color: "—", colorHex: "#a47864", volume: "50 ml",
    specs: [{ label: "Contenance", value: "50 ml" }, { label: "Texture", value: "Huile sèche" }],
    care: ["Appliquer 2 à 3 gouttes sur les longueurs."], stock: 28,
    isNew: true, complementary: ["c01", "c06"], publishedAt: "2026-11-30",
  },
  {
    id: "c04", slug: "kit-entretien-signature", name: "Kit d'entretien signature", category: "soin", collection: "soins",
    price: 49, shortDescription: "Brume, shampoing, sérum, brosse",
    description: "L'essentiel pour prendre soin de votre perruque : brume démêlante, shampoing doux, sérum et brosse à picots.",
    visuals: v("sable", "Kit d'entretien", 2), color: "—", colorHex: "#e6d8c6",
    specs: [{ label: "Contenu", value: "4 produits" }, { label: "Format", value: "Trousse en coton" }],
    care: ["Suivre les conseils de chaque produit."], stock: 15,
    featured: true, complementary: ["c05"], publishedAt: "2026-09-15",
  },
  {
    id: "c05", slug: "support-perruque-pliable", name: "Support de perruque pliable", category: "soin", collection: "soins",
    price: 15, shortDescription: "Préserve la forme · Voyage",
    description: "Un support léger et pliable qui préserve la forme de votre perruque, à la maison comme en voyage.",
    visuals: v("ivoire", "Support pliable", 2), color: "—", colorHex: "#f1e8dc",
    specs: [{ label: "Matière", value: "Polymère recyclé" }, { label: "Format", value: "Pliable" }],
    care: ["Nettoyer avec un chiffon humide."], stock: 50, complementary: ["c06"], publishedAt: "2026-02-11",
  },
  {
    id: "c06", slug: "brosse-demelante-picots", name: "Brosse démêlante à picots", category: "soin", collection: "soins",
    price: 14, shortDescription: "Picots larges · Bois de hêtre",
    description: "Des picots larges et arrondis qui démêlent sans tirer ni abîmer la fibre.",
    visuals: v("chatain", "Brosse démêlante", 2), color: "—", colorHex: "#5e3b26",
    specs: [{ label: "Matière", value: "Bois de hêtre" }, { label: "Picots", value: "Larges, arrondis" }],
    care: ["Retirer les fibres après usage."], stock: 2, complementary: ["c01"], publishedAt: "2026-02-11",
  },
];

export const reviews: Review[] = [
  { id: "r1", productId: "p01", author: "Cliente A.", rating: 5, title: "Avis exemple", body: "Emplacement réservé à un avis client vérifié, à publier depuis l'administration.", date: "2026-11-02", verified: true, status: "approved", placeholder: true },
  { id: "r2", productId: "p03", author: "Cliente B.", rating: 5, title: "Avis exemple", body: "Emplacement réservé à un avis client vérifié, avec photo lorsque disponible.", date: "2026-10-18", verified: true, status: "approved", placeholder: true },
  { id: "r3", productId: "p10", author: "Cliente C.", rating: 4, title: "Avis exemple", body: "Emplacement réservé à un avis client vérifié, modéré avant publication.", date: "2026-09-27", verified: true, status: "approved", placeholder: true },
];

export const promoCodes: PromoCode[] = [
  { code: "BIENVENUE10", kind: "percent", value: 10, active: true, description: "−10 % sur la première commande" },
  { code: "SOIN5", kind: "fixed", value: 5, minSubtotal: 40, active: true, description: "−5 € dès 40 € d'achat" },
  { code: "LIVRAISON", kind: "free-shipping", value: 0, active: true, description: "Livraison offerte" },
];

export const shippingMethods: ShippingMethod[] = [
  { id: "relay", name: "Point relais", carrier: "Mondial Relay", delay: "3 à 5 jours ouvrés", price: 4.9 },
  { id: "home", name: "Domicile", carrier: "Colissimo", delay: "2 à 3 jours ouvrés", price: 6.9 },
  { id: "express", name: "Express", carrier: "Chronopost", delay: "24 h ouvrées", price: 12.9 },
];

export const bundles: Bundle[] = [
  { id: "b1", name: "Rituel complet", productIds: ["c01", "c02", "c03"], discountPercent: 15 },
];

export const labels = {
  texture: { lisse: "Lisse", ondulee: "Ondulée", bouclee: "Bouclée", coily: "Coily", "body-wave": "Body wave" },
  wigType: { "lace-front": "Lace frontale", "full-lace": "Full lace", glueless: "Glueless", headband: "Headband", closure: "Closure" },
  laceType: { hd: "HD", transparente: "Transparente", "medium-brown": "Medium brown", aucune: "Sans lace" },
} as const;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const wigs = products.filter((p) => p.category === "perruque");
export const careProducts = products.filter((p) => p.category === "soin");
export const newArrivals = [...products].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).filter((p) => p.isNew);
export const bestSellers = products.filter((p) => p.bestSeller);
export const featured = products.filter((p) => p.featured && p.category === "perruque");
