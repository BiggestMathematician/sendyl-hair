"use client";

import { useMemo } from "react";
import { finalize, getProducts } from "@/data/catalog";
import { useDb } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";
import { useI18n } from "@/i18n/context";
import type { Product } from "@/lib/types";

// Catalogue fusionné : données statiques + modifications de l'administration
export function useCatalog(): Product[] {
  const { locale } = useI18n();
  const mounted = useMounted();
  const overrides = useDb((s) => s.overrides);
  const custom = useDb((s) => s.customProducts);
  return useMemo(() => {
    const seed = getProducts(locale);
    if (!mounted) return seed;
    return [...seed, ...custom]
      .filter((p) => !overrides[p.id]?.hidden)
      .map((p) => {
        const o = overrides[p.id];
        if (!o) return p;
        const { variants: vo, ...rest } = o;
        const variants = p.variants.map((v) => ({ ...v, ...vo?.[v.id] }));
        return finalize({ ...p, ...rest, variants }, locale);
      });
  }, [locale, mounted, overrides, custom]);
}

export const useProduct = (product: Product) => useCatalog().find((p) => p.id === product.id) ?? product;
