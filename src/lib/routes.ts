import type { Product } from "@/lib/types";
import { products } from "@/data/catalog";

// Les produits créés depuis l'admin démo n'ont pas de page statique : aperçu dynamique
export const productHref = (p: Product) =>
  products.some((s) => s.id === p.id) ? `/produit/${p.slug}/` : `/produit/apercu/?id=${p.id}`;
