import { formatPrice } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Price({ price, compareAt, className }: { price: number; compareAt?: number; className?: string }) {
  const onSale = compareAt && compareAt > price;
  return (
    <p className={cn("flex items-baseline gap-2 tabular-nums", className)}>
      {onSale ? (
        <>
          <span className="sr-only">Prix promotionnel :</span>
          <span className="text-mocha-deep">{formatPrice(price)}</span>
          <span className="sr-only">au lieu de</span>
          <s className="text-[0.85em] text-cocoa">{formatPrice(compareAt)}</s>
        </>
      ) : (
        <span>{formatPrice(price)}</span>
      )}
    </p>
  );
}
