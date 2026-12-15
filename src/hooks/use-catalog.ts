"use client";

import { useMemo } from "react";
import { products as seed } from "@/data/catalog";
import { useDb } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";
import type { Product } from "@/lib/types";

// Catalogue fusionné : données statiques + modifications de l'administration
export function useCatalog(): Product[] {
  const mounted = useMounted();
  const overrides = useDb((s) => s.overrides);
  const custom = useDb((s) => s.customProducts);
  return useMemo(() => {
    if (!mounted) return seed;
    return [...seed, ...custom]
      .filter((p) => !overrides[p.id]?.hidden)
      .map((p) => ({ ...p, ...overrides[p.id] }));
  }, [mounted, overrides, custom]);
}

export const useProduct = (product: Product) => useCatalog().find((p) => p.id === product.id) ?? product;
