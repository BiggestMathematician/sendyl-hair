import type { Locale } from "@/i18n/config";
import type { Bundle, Collection, ColorOption, Product, PromoCode, Review, Variant } from "@/lib/types";

// PLACEHOLDERS — à remplacer depuis l'administration (Payload CMS)

type L = Record<Locale, string>;
type ColorKey = keyof typeof palette;

const palette = {
  noir: { name: { fr: "Noir naturel", en: "Natural black" }, hex: "#1c1714", tone: "noir" },
  espresso: { name: { fr: "Espresso", en: "Espresso" }, hex: "#2f1d14", tone: "espresso" },
  chocolat: { name: { fr: "Brun chocolat", en: "Chocolate brown" }, hex: "#4a2e20", tone: "chocolat" },
  chatain: { name: { fr: "Châtain", en: "Chestnut" }, hex: "#5e3b26", tone: "chatain" },
  mocha: { name: { fr: "Ombré mocha", en: "Mocha ombré" }, hex: "#8a5f45", tone: "mocha" },
  cuivre: { name: { fr: "Cuivré", en: "Copper" }, hex: "#9a4a26", tone: "cuivre" },
  miel: { name: { fr: "Miel caramel", en: "Honey caramel" }, hex: "#b07a43", tone: "miel" },
};

const care: L[] = [
  { fr: "Démêlez de la pointe vers la racine avec une brosse à picots larges.", en: "Detangle from ends to roots with a wide-tooth brush." },
  { fr: "Lavez à l’eau tiède toutes les 10 à 15 utilisations avec un shampoing doux.", en: "Wash in lukewarm water every 10 to 15 wears with a gentle shampoo." },
  { fr: "Séchez à l’air libre sur un support, jamais au sèche-cheveux chaud.", en: "Air-dry on a stand, never with a hot blow-dryer." },
  { fr: "Coiffage à chaud possible jusqu’à 150 °C avec un protecteur thermique.", en: "Heat styling up to 150 °C (300 °F) with a heat protectant." },
];

const wigSpecs = (density: string, cap: L, lace: L) => [
  { label: { fr: "Fibre", en: "Fibre" }, value: { fr: "Fibre premium résistante à la chaleur", en: "Heat-resistant premium fibre" } },
  { label: { fr: "Densité", en: "Density" }, value: { fr: density, en: density } },
  { label: { fr: "Bonnet", en: "Cap" }, value: cap },
  { label: { fr: "Lace", en: "Lace" }, value: lace },
  { label: { fr: "Coiffage", en: "Styling" }, value: { fr: "Jusqu’à 150 °C", en: "Up to 150 °C (300 °F)" } },
];

const capMedium = { fr: "Moyen ajustable (55 cm)", en: "Medium, adjustable (55 cm)" };

interface Seed {
  id: string;
  slug: string;
  // Nom propre (perruques) ou nom traduit (soins)
  name: string | L;
  category: Product["category"];
  collection: string;
  short: L;
  description: L;
  basePrice: number;
  compareAt?: number;
  colors: ColorKey[];
  lengths: number[];
  stock: number;
  visualCount: number;
  tone?: string;
  hex?: string;
  texture?: Product["texture"];
  wigType?: Product["wigType"];
  laceType?: Product["laceType"];
  density?: string;
  volume?: string;
  specs: { label: L; value: L }[];
  care: L[];
  isNew?: boolean;
  bestSeller?: boolean;
  featured?: boolean;
  complementary?: string[];
  publishedAt: string;
}

const seeds: Seed[] = [
  {
    id: "p01", slug: "amara-body-wave", name: "Amara", category: "perruque", collection: "body-wave",
    short: { fr: "Body wave · Lace frontale HD", en: "Body wave · HD lace front" },
    description: { fr: "Une ondulation ample et souple, une lace HD qui se fond sur toutes les carnations. Amara offre un mouvement naturel dès la pose.", en: "A soft, generous wave and an HD lace that melts into every skin tone. Amara moves naturally from the very first wear." },
    basePrice: 179, colors: ["noir", "chocolat", "miel"], lengths: [18, 22, 26], stock: 14, visualCount: 4,
    texture: "body-wave", wigType: "lace-front", laceType: "hd", density: "180 %",
    specs: wigSpecs("180 %", capMedium, { fr: "Frontale HD 13x4", en: "HD lace front 13x4" }), care,
    bestSeller: true, featured: true, complementary: ["c01", "c03", "c04"], publishedAt: "2026-09-02",
  },
  {
    id: "p02", slug: "nyla-lisse", name: "Nyla", category: "perruque", collection: "lisses",
    short: { fr: "Lisse · Lace frontale transparente", en: "Straight · Transparent lace front" },
    description: { fr: "Un lisse miroir, léger et fluide. Nyla capte la lumière et retombe avec une précision impeccable.", en: "Mirror-straight, light and fluid. Nyla catches the light and falls with flawless precision." },
    basePrice: 169, colors: ["chocolat", "noir"], lengths: [22, 26, 30], stock: 9, visualCount: 3,
    texture: "lisse", wigType: "lace-front", laceType: "transparente", density: "180 %",
    specs: wigSpecs("180 %", capMedium, { fr: "Frontale transparente 13x4", en: "Transparent lace front 13x4" }), care,
    isNew: true, complementary: ["c01", "c02", "c05"], publishedAt: "2026-12-01",
  },
  {
    id: "p03", slug: "celeste-bouclee", name: "Céleste", category: "perruque", collection: "bouclees",
    short: { fr: "Bouclée · Glueless prête à porter", en: "Curly · Glueless, ready to wear" },
    description: { fr: "Des boucles généreuses et définies, une pose sans colle en quelques minutes. Céleste conjugue volume et légèreté.", en: "Defined, generous curls and a glue-free install in minutes. Céleste blends volume and lightness." },
    basePrice: 169, compareAt: 199, colors: ["miel", "chatain", "noir"], lengths: [16, 18, 20], stock: 4, visualCount: 4,
    texture: "bouclee", wigType: "glueless", laceType: "hd", density: "200 %",
    specs: wigSpecs("200 %", capMedium, { fr: "Glueless HD 5x5", en: "Glueless HD 5x5" }), care,
    bestSeller: true, featured: true, complementary: ["c03", "c01", "c06"], publishedAt: "2026-07-18",
  },
  {
    id: "p04", slug: "ines-bob-lisse", name: "Inès", category: "perruque", collection: "lisses",
    short: { fr: "Bob lisse · Closure 5x5", en: "Straight bob · 5x5 closure" },
    description: { fr: "Un carré net et graphique, au tombé parfait. Inès est l’allure courte, intemporelle et facile.", en: "A sharp, graphic bob with a perfect fall. Inès is the timeless, effortless short look." },
    basePrice: 109, colors: ["noir", "chocolat", "cuivre"], lengths: [10, 12, 14], stock: 22, visualCount: 3,
    texture: "lisse", wigType: "closure", laceType: "transparente", density: "150 %",
    specs: wigSpecs("150 %", capMedium, { fr: "Closure transparente 5x5", en: "Transparent 5x5 closure" }), care,
    bestSeller: true, complementary: ["c02", "c05"], publishedAt: "2026-05-10",
  },
  {
    id: "p05", slug: "zola-coily", name: "Zola", category: "perruque", collection: "coily",
    short: { fr: "Coily · Headband sans lace", en: "Coily · Headband, no lace" },
    description: { fr: "Une texture coily dense et aérienne, à porter en quelques secondes grâce à son bandeau intégré.", en: "A dense yet airy coily texture, on in seconds thanks to its built-in headband." },
    basePrice: 99, colors: ["noir", "espresso"], lengths: [14, 16, 18], stock: 18, visualCount: 3,
    texture: "coily", wigType: "headband", laceType: "aucune", density: "200 %",
    specs: wigSpecs("200 %", { fr: "Universel ajustable", en: "Universal, adjustable" }, { fr: "Sans lace, bandeau intégré", en: "No lace, built-in headband" }), care,
    isNew: true, complementary: ["c03", "c06"], publishedAt: "2026-11-24",
  },
  {
    id: "p06", slug: "maelys-ondulee", name: "Maëlys", category: "perruque", collection: "ondulees",
    short: { fr: "Ondulée · Full lace HD", en: "Wavy · HD full lace" },
    description: { fr: "Des vagues naturelles et une full lace HD pour toutes les coiffures, du chignon haut à la raie libre.", en: "Natural waves and an HD full lace for every style, from high buns to free parting." },
    basePrice: 219, colors: ["mocha", "chocolat"], lengths: [20, 24, 28], stock: 6, visualCount: 4,
    texture: "ondulee", wigType: "full-lace", laceType: "hd", density: "180 %",
    specs: wigSpecs("180 %", capMedium, { fr: "Full lace HD", en: "HD full lace" }), care,
    featured: true, complementary: ["c01", "c03", "c04"], publishedAt: "2026-10-12",
  },
  {
    id: "p07", slug: "kenza-lisse", name: "Kenza", category: "perruque", collection: "lisses",
    short: { fr: "Lisse · Lace frontale HD", en: "Straight · HD lace front" },
    description: { fr: "Une longueur spectaculaire et une lace HD invisible. Kenza est pensée pour les grandes occasions.", en: "Spectacular length and an invisible HD lace. Kenza is made for big occasions." },
    basePrice: 199, colors: ["cuivre", "noir"], lengths: [26, 30, 34], stock: 3, visualCount: 4,
    texture: "lisse", wigType: "lace-front", laceType: "hd", density: "200 %",
    specs: wigSpecs("200 %", capMedium, { fr: "Frontale HD 13x4", en: "HD lace front 13x4" }), care,
    isNew: true, featured: true, complementary: ["c01", "c02", "c04"], publishedAt: "2026-12-08",
  },
  {
    id: "p08", slug: "aicha-deep-wave", name: "Aïcha", category: "perruque", collection: "bouclees",
    short: { fr: "Deep wave · Glueless", en: "Deep wave · Glueless" },
    description: { fr: "Des ondulations profondes et rebondies. Aïcha se pose sans colle, en toute simplicité.", en: "Deep, bouncy waves. Aïcha goes on glue-free, effortlessly." },
    basePrice: 169, colors: ["chatain", "noir"], lengths: [18, 20, 24], stock: 0, visualCount: 3,
    texture: "bouclee", wigType: "glueless", laceType: "transparente", density: "180 %",
    specs: wigSpecs("180 %", capMedium, { fr: "Glueless transparente 5x5", en: "Transparent glueless 5x5" }), care,
    complementary: ["c03", "c01"], publishedAt: "2026-06-21",
  },
  {
    id: "p09", slug: "lina-bob-body-wave", name: "Lina", category: "perruque", collection: "body-wave",
    short: { fr: "Bob body wave · Closure", en: "Body wave bob · Closure" },
    description: { fr: "Un carré ondulé lumineux aux reflets dorés. Lina apporte douceur et éclat au quotidien.", en: "A luminous wavy bob with golden glints. Lina brings softness and radiance every day." },
    basePrice: 129, compareAt: 149, colors: ["miel", "noir"], lengths: [12, 14], stock: 11, visualCount: 3,
    texture: "body-wave", wigType: "closure", laceType: "hd", density: "150 %",
    specs: wigSpecs("150 %", capMedium, { fr: "Closure HD 5x5", en: "HD 5x5 closure" }), care,
    bestSeller: true, complementary: ["c01", "c02"], publishedAt: "2026-08-14",
  },
  {
    id: "p10", slug: "sora-ondulee", name: "Sora", category: "perruque", collection: "ondulees",
    short: { fr: "Ondulée · Full lace HD · Signature", en: "Wavy · HD full lace · Signature" },
    description: { fr: "Notre modèle signature : une full lace HD, des vagues longues et des reflets chauds.", en: "Our signature piece: an HD full lace, long waves and warm glints." },
    basePrice: 239, colors: ["espresso", "mocha"], lengths: [24, 28, 32], stock: 7, visualCount: 4,
    texture: "ondulee", wigType: "full-lace", laceType: "hd", density: "200 %",
    specs: wigSpecs("200 %", capMedium, { fr: "Full lace HD", en: "HD full lace" }), care,
    featured: true, bestSeller: true, complementary: ["c04", "c01", "c03"], publishedAt: "2026-04-03",
  },
  {
    id: "c01", slug: "brume-demelante-soyeuse", name: { fr: "Brume démêlante soyeuse", en: "Silky detangling mist" }, category: "soin", collection: "soins",
    short: { fr: "250 ml · Démêle et protège", en: "250 ml · Detangles and protects" },
    description: { fr: "Une brume légère qui démêle instantanément les fibres, limite les frisottis et préserve l’éclat.", en: "A light mist that instantly detangles fibres, tames frizz and preserves shine." },
    basePrice: 24, colors: [], lengths: [], stock: 40, visualCount: 2, tone: "sable", hex: "#e6d8c6", volume: "250 ml",
    specs: [{ label: { fr: "Contenance", en: "Size" }, value: { fr: "250 ml", en: "250 ml" } }, { label: { fr: "Usage", en: "Use" }, value: { fr: "Avant chaque coiffage", en: "Before each styling" } }],
    care: [{ fr: "Vaporiser à 20 cm sur fibres sèches.", en: "Spray from 20 cm onto dry fibres." }, { fr: "Démêler de la pointe vers la racine.", en: "Detangle from ends to roots." }],
    bestSeller: true, complementary: ["c05", "c02"], publishedAt: "2026-03-01",
  },
  {
    id: "c02", slug: "shampoing-doux-fibres", name: { fr: "Shampoing doux fibres", en: "Gentle fibre shampoo" }, category: "soin", collection: "soins",
    short: { fr: "300 ml · Sans sulfates", en: "300 ml · Sulfate-free" },
    description: { fr: "Un nettoyage délicat formulé pour les fibres premium, sans sulfates ni alourdissement.", en: "A gentle cleanse formulated for premium fibres, sulfate-free and weightless." },
    basePrice: 19, colors: [], lengths: [], stock: 35, visualCount: 2, tone: "ivoire", hex: "#f1e8dc", volume: "300 ml",
    specs: [{ label: { fr: "Contenance", en: "Size" }, value: { fr: "300 ml", en: "300 ml" } }, { label: { fr: "Formule", en: "Formula" }, value: { fr: "Sans sulfates", en: "Sulfate-free" } }],
    care: [{ fr: "Diluer une noisette dans un bain d’eau tiède.", en: "Dilute a small amount in lukewarm water." }, { fr: "Rincer sans frotter.", en: "Rinse without rubbing." }],
    complementary: ["c01", "c03"], publishedAt: "2026-03-01",
  },
  {
    id: "c03", slug: "serum-brillance", name: { fr: "Sérum brillance", en: "Shine serum" }, category: "soin", collection: "soins",
    short: { fr: "50 ml · Éclat et anti-frisottis", en: "50 ml · Shine and anti-frizz" },
    description: { fr: "Quelques gouttes pour raviver l’éclat, discipliner les pointes et redonner du mouvement.", en: "A few drops to revive shine, smooth the ends and restore movement." },
    basePrice: 22, colors: [], lengths: [], stock: 28, visualCount: 2, tone: "mocha", hex: "#a47864", volume: "50 ml",
    specs: [{ label: { fr: "Contenance", en: "Size" }, value: { fr: "50 ml", en: "50 ml" } }, { label: { fr: "Texture", en: "Texture" }, value: { fr: "Huile sèche", en: "Dry oil" } }],
    care: [{ fr: "Appliquer 2 à 3 gouttes sur les longueurs.", en: "Apply 2 to 3 drops to the lengths." }],
    isNew: true, complementary: ["c01", "c06"], publishedAt: "2026-11-30",
  },
  {
    id: "c04", slug: "kit-entretien-signature", name: { fr: "Kit d’entretien signature", en: "Signature care kit" }, category: "soin", collection: "soins",
    short: { fr: "Brume, shampoing, sérum, brosse", en: "Mist, shampoo, serum, brush" },
    description: { fr: "L’essentiel pour prendre soin de votre perruque : brume démêlante, shampoing doux, sérum et brosse à picots.", en: "Everything your wig needs: detangling mist, gentle shampoo, serum and wide-tooth brush." },
    basePrice: 49, colors: [], lengths: [], stock: 15, visualCount: 2, tone: "sable", hex: "#e6d8c6",
    specs: [{ label: { fr: "Contenu", en: "Contents" }, value: { fr: "4 produits", en: "4 products" } }, { label: { fr: "Format", en: "Format" }, value: { fr: "Trousse en coton", en: "Cotton pouch" } }],
    care: [{ fr: "Suivre les conseils de chaque produit.", en: "Follow each product’s instructions." }],
    featured: true, complementary: ["c05"], publishedAt: "2026-09-15",
  },
  {
    id: "c05", slug: "support-perruque-pliable", name: { fr: "Support de perruque pliable", en: "Foldable wig stand" }, category: "soin", collection: "soins",
    short: { fr: "Préserve la forme · Voyage", en: "Keeps the shape · Travel" },
    description: { fr: "Un support léger et pliable qui préserve la forme de votre perruque, à la maison comme en voyage.", en: "A light, foldable stand that keeps your wig in shape, at home or travelling." },
    basePrice: 15, colors: [], lengths: [], stock: 50, visualCount: 2, tone: "ivoire", hex: "#f1e8dc",
    specs: [{ label: { fr: "Matière", en: "Material" }, value: { fr: "Polymère recyclé", en: "Recycled polymer" } }, { label: { fr: "Format", en: "Format" }, value: { fr: "Pliable", en: "Foldable" } }],
    care: [{ fr: "Nettoyer avec un chiffon humide.", en: "Wipe with a damp cloth." }],
    complementary: ["c06"], publishedAt: "2026-02-11",
  },
  {
    id: "c06", slug: "brosse-demelante-picots", name: { fr: "Brosse démêlante à picots", en: "Wide-pin detangling brush" }, category: "soin", collection: "soins",
    short: { fr: "Picots larges · Bois de hêtre", en: "Wide pins · Beech wood" },
    description: { fr: "Des picots larges et arrondis qui démêlent sans tirer ni abîmer la fibre.", en: "Wide, rounded pins that detangle without pulling or damaging the fibre." },
    basePrice: 14, colors: [], lengths: [], stock: 2, visualCount: 2, tone: "chatain", hex: "#5e3b26",
    specs: [{ label: { fr: "Matière", en: "Material" }, value: { fr: "Bois de hêtre", en: "Beech wood" } }, { label: { fr: "Picots", en: "Pins" }, value: { fr: "Larges, arrondis", en: "Wide, rounded" } }],
    care: [{ fr: "Retirer les fibres après usage.", en: "Remove fibres after use." }],
    complementary: ["c01"], publishedAt: "2026-02-11",
  },
];

const letters = ["a", "b", "c", "d"];

export const visualsFor = (p: Pick<Product, "name">, tone: string, count: number, locale: Locale) =>
  Array.from({ length: count }, (_, i) => ({
    src: `${tone}-${letters[i]}`,
    alt: locale === "fr" ? `Visuel provisoire du modèle ${p.name}, vue ${i + 1}` : `Placeholder visual of ${p.name}, view ${i + 1}`,
    tone,
  }));

// Prix : +10 € par palier de longueur ; stock réparti de façon déterministe
function buildVariants(s: Seed): Variant[] {
  if (!s.colors.length) return [{ id: `${s.id}-std`, sku: `SH-${s.id.toUpperCase()}`, price: s.basePrice, compareAtPrice: s.compareAt, stock: s.stock }];
  return s.colors.flatMap((c, ci) =>
    s.lengths.map((len, li) => ({
      id: `${s.id}-${c}-${len}`,
      sku: `SH-${s.id.toUpperCase()}-${c.slice(0, 3).toUpperCase()}-${len}`,
      color: c,
      lengthInches: len,
      price: s.basePrice + li * 10,
      compareAtPrice: s.compareAt ? s.compareAt + li * 10 : undefined,
      stock: Math.max(0, s.stock - ci * 2 - li * 3),
    })),
  );
}

// Recalcule les champs dérivés d'un produit à partir de ses variantes
export function finalize(p: Product, locale: Locale): Product {
  const cheapest = p.variants.reduce((a, b) => (b.price < a.price ? b : a), p.variants[0]);
  const first = p.colors[0];
  return {
    ...p,
    price: cheapest.price,
    compareAtPrice: cheapest.compareAtPrice,
    stock: p.variants.reduce((n, v) => n + v.stock, 0),
    color: first?.name ?? "—",
    colorHex: first?.hex ?? p.colorHex,
    lengthInches: p.lengths[0],
    visuals: first ? visualsFor(p, first.tone, p.visuals.length, locale) : p.visuals,
  };
}

function build(s: Seed, locale: Locale): Product {
  const name = typeof s.name === "string" ? s.name : s.name[locale];
  const colors: ColorOption[] = s.colors.map((c) => ({ name: palette[c].name[locale], hex: palette[c].hex, tone: c }));
  const product: Product = {
    id: s.id, slug: s.slug, name, category: s.category, collection: s.collection,
    shortDescription: s.short[locale], description: s.description[locale],
    price: s.basePrice, color: "—", colorHex: s.hex ?? "#8a5f45",
    visuals: visualsFor({ name }, s.tone ?? palette[s.colors[0]].tone, s.visualCount, locale),
    texture: s.texture, wigType: s.wigType, laceType: s.laceType, density: s.density, capSize: s.category === "perruque" ? capMedium[locale] : undefined, volume: s.volume,
    specs: s.specs.map((x) => ({ label: x.label[locale], value: x.value[locale] })),
    care: s.care.map((c) => c[locale]),
    stock: s.stock, isNew: s.isNew, bestSeller: s.bestSeller, featured: s.featured, complementary: s.complementary, publishedAt: s.publishedAt,
    colors, lengths: s.lengths, variants: buildVariants(s),
  };
  return finalize(product, locale);
}

const cache = new Map<Locale, Product[]>();
export const getProducts = (locale: Locale) => {
  if (!cache.has(locale)) cache.set(locale, seeds.map((s) => build(s, locale)));
  return cache.get(locale)!;
};

export const getProduct = (slug: string, locale: Locale) => getProducts(locale).find((p) => p.slug === slug);
export const getProductById = (id: string, locale: Locale) => getProducts(locale).find((p) => p.id === id);
export const productSlugs = seeds.map((s) => s.slug);

export const shop = (locale: Locale) => {
  const all = getProducts(locale);
  return {
    wigs: all.filter((p) => p.category === "perruque"),
    care: all.filter((p) => p.category === "soin"),
    newArrivals: [...all].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).filter((p) => p.isNew),
    bestSellers: all.filter((p) => p.bestSeller),
    featured: all.filter((p) => p.featured && p.category === "perruque"),
  };
};

export const variantLabel = (p: Product, v: Variant) =>
  [p.colors.find((c) => c.tone === v.color)?.name, v.lengthInches && `${v.lengthInches}"`].filter(Boolean).join(" · ");

const collectionSeeds = [
  { slug: "lisses", name: { fr: "Lisses", en: "Straight" }, description: { fr: "Des longueurs fluides et un tombé miroir.", en: "Fluid lengths and a mirror-like fall." }, tone: "noir" },
  { slug: "body-wave", name: { fr: "Body Wave", en: "Body Wave" }, description: { fr: "Une ondulation ample, souple et lumineuse.", en: "A soft, generous and luminous wave." }, tone: "mocha" },
  { slug: "ondulees", name: { fr: "Ondulées", en: "Wavy" }, description: { fr: "Des vagues naturelles au mouvement maîtrisé.", en: "Natural waves with controlled movement." }, tone: "chocolat" },
  { slug: "bouclees", name: { fr: "Bouclées", en: "Curly" }, description: { fr: "Des boucles définies, pleines de volume.", en: "Defined curls, full of volume." }, tone: "miel" },
  { slug: "coily", name: { fr: "Coily", en: "Coily" }, description: { fr: "La texture afro sublimée, dense et légère.", en: "Afro texture elevated, dense yet light." }, tone: "espresso" },
];

export const getCollections = (locale: Locale): Collection[] =>
  collectionSeeds.map((c) => ({ slug: c.slug, name: c.name[locale], description: c.description[locale], tone: c.tone }));

export const reviews: Review[] = [
  { id: "r1", productId: "p01", author: "Cliente A.", rating: 5, title: "—", body: "", date: "2026-11-02", verified: true, status: "approved", placeholder: true },
  { id: "r2", productId: "p03", author: "Cliente B.", rating: 5, title: "—", body: "", date: "2026-10-18", verified: true, status: "approved", placeholder: true },
  { id: "r3", productId: "p10", author: "Cliente C.", rating: 4, title: "—", body: "", date: "2026-09-27", verified: true, status: "approved", placeholder: true },
];

export const promoCodes: PromoCode[] = [
  { code: "BIENVENUE10", kind: "percent", value: 10, active: true, description: "−10 %" },
  { code: "SOIN5", kind: "fixed", value: 5, minSubtotal: 40, active: true, description: "−5 €" },
  { code: "LIVRAISON", kind: "free-shipping", value: 0, active: true, description: "0 € shipping" },
];

export const bundles: Bundle[] = [{ id: "b1", name: "Rituel complet", productIds: ["c01", "c02", "c03"], discountPercent: 15 }];

