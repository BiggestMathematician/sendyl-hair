"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/lib/types";

interface CartState {
  lines: CartLine[];
  promoCode?: string;
  open: boolean;
  add: (productId: string, variantId: string, quantity?: number) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  remove: (variantId: string) => void;
  setPromo: (code?: string) => void;
  setOpen: (open: boolean) => void;
  clear: () => void;
}

// Une ligne de panier par variante (couleur × longueur)
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      add: (productId, variantId, quantity = 1) =>
        set((s) => {
          const line = s.lines.find((l) => l.variantId === variantId);
          const lines = line
            ? s.lines.map((l) => (l.variantId === variantId ? { ...l, quantity: l.quantity + quantity } : l))
            : [...s.lines, { productId, variantId, quantity }];
          return { lines, open: true };
        }),
      setQuantity: (variantId, quantity) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.variantId === variantId ? { ...l, quantity } : l)).filter((l) => l.quantity > 0),
        })),
      remove: (variantId) => set((s) => ({ lines: s.lines.filter((l) => l.variantId !== variantId) })),
      setPromo: (promoCode) => set({ promoCode }),
      setOpen: (open) => set({ open }),
      clear: () => set({ lines: [], promoCode: undefined }),
    }),
    {
      name: "sendyl-cart",
      version: 2,
      // Les paniers d'avant les variantes ne sont pas récupérables
      migrate: () => ({ lines: [] as CartLine[] }),
      partialize: ({ lines, promoCode }) => ({ lines, promoCode }),
    },
  ),
);
