import { getCollections } from "@/data/catalog";
import type { Locale } from "@/i18n/config";
import type { ClientDictionary as Dictionary } from "@/i18n/fr/client";

export const mainNav = (t: Dictionary) => [
  { href: "/nouveautes/", label: t.common.nav.new },
  { href: "/meilleures-ventes/", label: t.common.nav.bestSellers },
  { href: "/perruques/", label: t.common.nav.wigs, mega: true },
  { href: "/soins/", label: t.common.nav.care },
  { href: "/a-propos/", label: t.common.nav.house },
  { href: "/contact/", label: t.common.nav.contact },
];

export const megaMenu = (t: Dictionary, locale: Locale) => ({
  textures: getCollections(locale).map((c) => ({ href: `/collections/${c.slug}/`, label: c.name })),
  types: Object.entries(t.common.labels.wigType).map(([k, label]) => ({ href: `/perruques/?type=${k}`, label })),
  lengths: [
    { href: "/perruques/?longueur=courte", label: t.common.nav.lengthShort },
    { href: "/perruques/?longueur=mi-longue", label: t.common.nav.lengthMid },
    { href: "/perruques/?longueur=longue", label: t.common.nav.lengthLong },
  ],
});

export const footerNav = (t: Dictionary) => {
  const f = t.common.footer;
  return [
    {
      title: f.shop,
      links: [
        { href: "/perruques/", label: t.common.nav.allWigs },
        { href: "/nouveautes/", label: t.common.nav.new },
        { href: "/meilleures-ventes/", label: t.common.nav.bestSellers },
        { href: "/soins/", label: f.careAccessories },
      ],
    },
    {
      title: f.help,
      links: [
        { href: "/livraison-retours/", label: f.shipping },
        { href: "/faq/", label: f.faq },
        { href: "/compte/commandes/", label: f.track },
        { href: "/contact/", label: f.write },
      ],
    },
    {
      title: f.house,
      links: [
        { href: "/a-propos/", label: f.story },
        { href: "/compte/accessibilite/", label: f.accessibility },
        { href: "/plan-du-site/", label: f.sitemap },
      ],
    },
    {
      title: f.info,
      links: [
        { href: "/mentions-legales/", label: f.legal },
        { href: "/cgv/", label: f.terms },
        { href: "/confidentialite/", label: f.privacy },
      ],
    },
  ];
};
