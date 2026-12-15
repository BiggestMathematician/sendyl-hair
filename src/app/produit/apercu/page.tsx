"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ProductDetail } from "@/components/product/product-detail";
import { useCatalog } from "@/hooks/use-catalog";

function Preview() {
  const id = useSearchParams().get("id");
  const product = useCatalog().find((p) => p.id === id);
  if (!product) return <p className="py-24 text-center text-cocoa">Produit introuvable.</p>;
  return <ProductDetail product={product} />;
}

// Aperçu des produits créés depuis l'administration démo (non indexé)
export default function Page() {
  return (
    <div className="container-luxe pt-8">
      <meta name="robots" content="noindex" />
      <Suspense>
        <Preview />
      </Suspense>
    </div>
  );
}
