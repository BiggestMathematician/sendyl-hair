import { Truck } from "lucide-react";
import { formatPrice, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FreeShippingMeter({ gap, className }: { gap: number; className?: string }) {
  const progress = Math.min(100, ((site.freeShippingThreshold - gap) / site.freeShippingThreshold) * 100);
  return (
    <div className={cn("text-sm", className)}>
      <p className="flex items-center gap-2">
        <Truck className="size-4 text-gold-deep" aria-hidden strokeWidth={1.4} />
        {gap > 0 ? (
          <span>
            Plus que <strong className="font-medium">{formatPrice(gap)}</strong> pour la livraison offerte
          </span>
        ) : (
          <span>La livraison standard vous est offerte</span>
        )}
      </p>
      <div
        role="progressbar"
        aria-label="Progression vers la livraison offerte"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="mt-2.5 h-px bg-linen"
      >
        <div className="h-px bg-gold-deep transition-[width] duration-700" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
