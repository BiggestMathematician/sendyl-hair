"use client";

import { Star } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  const { t } = useI18n();
  return (
    <div className={cn("flex items-center gap-2 text-sm", className)}>
      <span role="img" aria-label={t.shop.rating.label(value.toFixed(1))} className="flex text-gold-deep">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden className={cn("size-3.5", i < Math.round(value) ? "fill-current" : "opacity-40")} strokeWidth={1.2} />
        ))}
      </span>
      {count !== undefined && <span className="text-cocoa">{t.shop.rating.count(count)}</span>}
    </div>
  );
}
