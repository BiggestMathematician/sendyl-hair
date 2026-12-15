"use client";

import { useRef, useState } from "react";
import { ProductVisual } from "@/components/brand/product-visual";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

// Galerie : défilement natif sur mobile, vignettes sur ordinateur
export function Gallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    setActive(i);
    track.current?.children[i]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <div className="lg:grid lg:grid-cols-[5rem_1fr] lg:gap-4">
      <div role="tablist" aria-label="Vues du produit" className="order-2 mt-3 flex gap-2 lg:order-1 lg:mt-0 lg:flex-col">
        {product.visuals.map((v, i) => (
          <button
            key={v.src}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Vue ${i + 1} sur ${product.visuals.length}`}
            onClick={() => go(i)}
            className={cn("w-14 ring-offset-2 ring-offset-ivory transition lg:w-full", active === i ? "ring-1 ring-espresso" : "opacity-70 hover:opacity-100")}
          >
            <ProductVisual visual={v} index={i} />
          </button>
        ))}
      </div>
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setActive(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="order-1 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:order-2"
      >
        {product.visuals.map((v, i) => (
          <ProductVisual key={v.src} visual={v} index={i} priority={i === 0} className="w-full shrink-0 snap-start" />
        ))}
      </div>
      {product.video && (
        <video controls preload="none" className="order-3 mt-4 w-full lg:col-start-2" aria-label={`Vidéo de présentation ${product.name}`}>
          <source src={product.video} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
