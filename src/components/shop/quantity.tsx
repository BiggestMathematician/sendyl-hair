"use client";

import { Minus, Plus } from "lucide-react";
import { useI18n } from "@/i18n/context";

interface QuantityProps {
  value: number;
  max?: number;
  label: string;
  onChange: (v: number) => void;
}

export function Quantity({ value, max = 10, label, onChange }: QuantityProps) {
  const { t } = useI18n();
  return (
    <div role="group" aria-label={t.shop.quantity.group(label)} className="inline-flex h-10 items-center border border-input">
      <button type="button" aria-label={t.shop.quantity.decrease} onClick={() => onChange(value - 1)} className="grid size-10 place-items-center hover:bg-sand">
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span aria-live="polite" className="w-8 text-center text-sm tabular-nums">{value}</span>
      <button
        type="button"
        aria-label={t.shop.quantity.increase}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="grid size-10 place-items-center hover:bg-sand disabled:opacity-40"
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
