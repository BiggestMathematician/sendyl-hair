import { ProductCard } from "@/components/shop/product-card";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductGrid({ products, className, priority = 0 }: { products: Product[]; className?: string; priority?: number }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4", className)}>
      {products.map((p, i) => (
        <li key={p.id} className="reveal">
          <ProductCard product={p} priority={i < priority} />
        </li>
      ))}
    </ul>
  );
}
