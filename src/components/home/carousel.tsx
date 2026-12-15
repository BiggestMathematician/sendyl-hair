import { ProductCard } from "@/components/shop/product-card";
import type { Product } from "@/lib/types";

// Carrousel natif par défilement (scroll-snap), sans JavaScript
export function Carousel({ products, label }: { products: Product[]; label: string }) {
  return (
    <ul
      aria-label={label}
      tabIndex={0}
      className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 [scrollbar-color:var(--linen)_transparent] [scrollbar-width:thin] sm:gap-6"
    >
      {products.map((p) => (
        <li key={p.id} className="w-[70%] shrink-0 snap-start sm:w-[42%] lg:w-[23.5%]">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
