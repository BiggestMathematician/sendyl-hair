"use client";

import { useId, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/stores/cart";
import { useDb } from "@/stores/db";
import { useI18n } from "@/i18n/context";

export function usePromo() {
  const code = useCart((s) => s.promoCode);
  const promos = useDb((s) => s.promos);
  return promos.find((p) => p.code === code && p.active);
}

export function PromoField() {
  const id = useId();
  const { t, price } = useI18n();
  const promo = usePromo();
  const promos = useDb((s) => s.promos);
  const setPromo = useCart((s) => s.setPromo);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const apply = () => {
    const found = promos.find((p) => p.code === value.trim().toUpperCase() && p.active);
    if (!found) return setError(t.shop.promo.invalid);
    setError("");
    setPromo(found.code);
  };

  if (promo)
    return (
      <p className="flex items-center justify-between bg-sand px-4 py-3 text-sm">
        <span>
          {t.shop.promo.code} <strong className="font-medium">{promo.code}</strong> ·{" "}
          {promo.kind === "percent" ? t.shop.promo.percent(promo.value) : promo.kind === "fixed" ? t.shop.promo.fixed(price(promo.value)) : t.shop.promo.freeShipping}
        </span>
        <button type="button" onClick={() => setPromo(undefined)} aria-label={t.shop.promo.remove(promo.code)} className="grid size-8 place-items-center">
          <X className="size-4" aria-hidden />
        </button>
      </p>
    );

  return (
    // Pas de <form> : le champ vit aussi dans le formulaire de commande
    <div>
      <label htmlFor={id} className="text-sm">{t.shop.promo.label}</label>
      <div className="mt-2 flex gap-2">
        <Input id={id} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), apply())} aria-invalid={!!error} aria-describedby={`${id}-err`} className="h-10 uppercase" />
        <Button type="button" variant="outline" size="sm" onClick={apply}>{t.shop.promo.apply}</Button>
      </div>
      <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-destructive">{error}</p>
    </div>
  );
}
