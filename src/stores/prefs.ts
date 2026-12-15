"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface A11yPrefs {
  contrast: boolean;
  text: "md" | "lg" | "xl";
  font: "brand" | "legible";
  spacing: boolean;
  links: boolean;
  motion: "auto" | "reduce";
  focus: boolean;
}

export const defaultA11y: A11yPrefs = {
  contrast: false,
  text: "md",
  font: "brand",
  spacing: false,
  links: false,
  motion: "auto",
  focus: false,
};

interface PrefsState {
  a11y: A11yPrefs;
  setA11y: (patch: Partial<A11yPrefs>) => void;
  resetA11y: () => void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      a11y: defaultA11y,
      setA11y: (patch) => set((s) => ({ a11y: { ...s.a11y, ...patch } })),
      resetA11y: () => set({ a11y: defaultA11y }),
    }),
    { name: "sendyl-prefs" },
  ),
);
