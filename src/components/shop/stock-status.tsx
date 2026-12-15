import { cn } from "@/lib/utils";

export const stockLabel = (stock: number) =>
  stock <= 0 ? "Rupture de stock" : stock <= 5 ? `Plus que ${stock} en stock` : "En stock, expédié sous 24 h";

export function StockStatus({ stock, className }: { stock: number; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 text-sm", className)}>
      <span aria-hidden className={cn("size-2 rounded-full", stock <= 0 ? "bg-destructive" : stock <= 5 ? "bg-gold" : "bg-[#5d7a4e]")} />
      {stockLabel(stock)}
    </p>
  );
}
