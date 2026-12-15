"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/lib/types";

interface CartState {
  lines: CartLine[];
  promoCode?: string;
  open: boolean;
  add: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  setPromo: (code?: string) => void;
  setOpen: (open: boolean) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      add: (productId, quantity = 1) =>
        set((s) => {
          const line = s.lines.find((l) => l.productId === productId);
          const lines = line
            ? s.lines.map((l) => (l.productId === productId ? { ...l, quantity: l.quantity + quantity } : l))
            : [...s.lines, { productId, quantity }];
          return { lines, open: true };
        }),
      setQuantity: (productId, quantity) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.productId === productId ? { ...l, quantity } : l))
            .filter((l) => l.quantity > 0),
        })),
      remove: (productId) => set((s) => ({ lines: s.lines.filter((l) => l.productId !== productId) })),
      setPromo: (promoCode) => set({ promoCode }),
      setOpen: (open) => set({ open }),
      clear: () => set({ lines: [], promoCode: undefined }),
    }),
    { name: "sendyl-cart", partialize: ({ lines, promoCode }) => ({ lines, promoCode }) },
  ),
);
