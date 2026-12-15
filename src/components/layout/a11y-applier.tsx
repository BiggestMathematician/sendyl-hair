"use client";

import { useEffect } from "react";
import { usePrefs } from "@/stores/prefs";

// Applique les préférences d'accessibilité du profil sur <html>
export function A11yApplier() {
  const a11y = usePrefs((s) => s.a11y);
  useEffect(() => {
    const root = document.documentElement;
    for (const [key, value] of Object.entries(a11y)) root.dataset[`a11y${key[0].toUpperCase()}${key.slice(1)}`] = String(value);
  }, [a11y]);
  return null;
}
