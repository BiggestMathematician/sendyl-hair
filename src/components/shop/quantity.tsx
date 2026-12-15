"use client";

import { Minus, Plus } from "lucide-react";

interface QuantityProps {
  value: number;
  max?: number;
  label: string;
  onChange: (v: number) => void;
}

export function Quantity({ value, max = 10, label, onChange }: QuantityProps) {
  return (
    <div role="group" aria-label={`Quantité, ${label}`} className="inline-flex h-10 items-center border border-input">
      <button type="button" aria-label="Diminuer la quantité" onClick={() => onChange(value - 1)} className="grid size-10 place-items-center hover:bg-sand">
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span aria-live="polite" className="w-8 text-center text-sm tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Augmenter la quantité"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="grid size-10 place-items-center hover:bg-sand disabled:opacity-40"
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
