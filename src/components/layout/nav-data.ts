import { collections, labels } from "@/data/catalog";

export const mainNav = [
  { href: "/nouveautes/", label: "Nouveautés" },
  { href: "/meilleures-ventes/", label: "Meilleures ventes" },
  { href: "/perruques/", label: "Perruques", mega: true },
  { href: "/soins/", label: "Soins" },
  { href: "/a-propos/", label: "La maison" },
  { href: "/contact/", label: "Contact" },
];

export const megaMenu = {
  textures: collections.map((c) => ({ href: `/collections/${c.slug}/`, label: c.name })),
  types: Object.entries(labels.wigType).map(([k, label]) => ({ href: `/perruques/?type=${k}`, label })),
  lengths: [
    { href: "/perruques/?longueur=courte", label: "Courtes · jusqu'à 14\"" },
    { href: "/perruques/?longueur=mi-longue", label: "Mi-longues · 16 à 22\"" },
    { href: "/perruques/?longueur=longue", label: "Longues · 24\" et plus" },
  ],
};

export const footerNav = [
  {
    title: "Boutique",
    links: [
      { href: "/perruques/", label: "Toutes les perruques" },
      { href: "/nouveautes/", label: "Nouveautés" },
      { href: "/meilleures-ventes/", label: "Meilleures ventes" },
      { href: "/soins/", label: "Soins & accessoires" },
    ],
  },
  {
    title: "Aide",
    links: [
      { href: "/livraison-retours/", label: "Livraison & retours" },
      { href: "/faq/", label: "Questions fréquentes" },
      { href: "/compte/commandes/", label: "Suivre ma commande" },
      { href: "/contact/", label: "Nous écrire" },
    ],
  },
  {
    title: "La maison",
    links: [
      { href: "/a-propos/", label: "Notre histoire" },
      { href: "/compte/accessibilite/", label: "Accessibilité" },
      { href: "/plan-du-site/", label: "Plan du site" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "/mentions-legales/", label: "Mentions légales" },
      { href: "/cgv/", label: "Conditions générales de vente" },
      { href: "/confidentialite/", label: "Confidentialité & cookies" },
    ],
  },
];
