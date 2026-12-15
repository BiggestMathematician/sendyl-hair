"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { ProductVisual } from "@/components/brand/product-visual";
import { Price } from "@/components/shop/price";
import { useCart } from "@/stores/cart";
import { useProduct } from "@/hooks/use-catalog";
import { productHref } from "@/lib/routes";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductCard({ product: base, priority, className }: { product: Product; priority?: boolean; className?: string }) {
  const product = useProduct(base);
  const add = useCart((s) => s.add);
  const soldOut = product.stock <= 0;
  const badge = soldOut ? "Épuisé" : product.compareAtPrice ? "Offre" : product.isNew ? "Nouveau" : product.bestSeller ? "Best-seller" : undefined;
  const href = productHref(product);

  return (
    <article className={cn("group relative", className)}>
      <div className="relative overflow-hidden">
        <ProductVisual visual={product.visuals[0]} priority={priority} className="transition-transform duration-[1.2s] ease-(--ease-luxe) group-hover:scale-[1.04]" />
        {product.visuals[1] && (
          <ProductVisual visual={product.visuals[1]} index={1} className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        )}
        {badge && (
          <span className="absolute left-3 top-3 bg-ivory/95 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.16em] text-espresso">{badge}</span>
        )}
        {!soldOut && (
          <button
            type="button"
            onClick={() => add(product.id)}
            aria-label={`Ajouter ${product.name} au panier`}
            className="absolute bottom-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-ivory text-espresso shadow-sm transition-all duration-500 hover:bg-espresso hover:text-ivory lg:translate-y-3 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
          >
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl leading-tight">
            <Link href={href} className="after:absolute after:inset-0">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-[0.8rem] text-cocoa">{product.shortDescription}</p>
        </div>
        <Price price={product.price} compareAt={product.compareAtPrice} className="text-sm" />
      </div>
      {product.category === "perruque" && (
        <p className="mt-2 flex items-center gap-2 text-xs text-cocoa">
          <span aria-hidden className="size-3 rounded-full ring-1 ring-linen" style={{ background: product.colorHex }} />
          {product.color}
        </p>
      )}
    </article>
  );
}
