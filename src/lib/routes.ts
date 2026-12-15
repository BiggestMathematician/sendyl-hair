import type { Product } from "@/lib/types";
import { productSlugs } from "@/data/catalog";

// Les produits créés depuis l'admin démo n'ont pas de page statique : aperçu dynamique
export const productHref = (p: Product) =>
  productSlugs.includes(p.slug) ? `/produit/${p.slug}/` : `/produit/apercu/?id=${p.id}`;
