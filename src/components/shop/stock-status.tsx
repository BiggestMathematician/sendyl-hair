"use client";

import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function StockStatus({ stock, className }: { stock: number; className?: string }) {
  const { t } = useI18n();
  return (
    <p className={cn("flex items-center gap-2 text-sm", className)}>
      <span aria-hidden className={cn("size-2 rounded-full", stock <= 0 ? "bg-destructive" : stock <= 5 ? "bg-gold" : "bg-[#5d7a4e]")} />
      {stock <= 0 ? t.shop.stock.out : stock <= 5 ? t.shop.stock.low(stock) : t.shop.stock.in}
    </p>
  );
}
