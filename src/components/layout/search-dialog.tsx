"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ProductVisual } from "@/components/brand/product-visual";
import { useCatalog } from "@/hooks/use-catalog";
import { formatPrice } from "@/lib/site";

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const catalog = useCatalog();
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const n = normalize(q.trim());
    if (!n) return [];
    return catalog.filter((p) => normalize(`${p.name} ${p.shortDescription} ${p.color} ${p.collection}`).includes(n)).slice(0, 6);
  }, [q, catalog]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-0 max-w-none translate-y-0 rounded-none bg-ivory p-0 sm:max-w-none">
        <DialogTitle className="sr-only">Rechercher un produit</DialogTitle>
        <div className="container-luxe py-8">
          <label htmlFor="site-search" className="eyebrow">Rechercher</label>
          <div className="mt-3 flex items-center gap-3 border-b border-espresso/40 pb-3">
            <Search className="size-5 text-cocoa" aria-hidden strokeWidth={1.4} />
            <input
              id="site-search"
              type="search"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Body wave, 26 pouces, miel…"
              className="w-full bg-transparent font-serif text-2xl outline-none placeholder:text-cocoa/70 sm:text-3xl"
            />
          </div>
          <p role="status" className="sr-only">{q && `${results.length} résultat${results.length > 1 ? "s" : ""}`}</p>
          {q && results.length === 0 && <p className="mt-6 text-cocoa">Aucun résultat pour « {q} ».</p>}
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/produit/${p.slug}/`} onClick={() => onOpenChange(false)} className="group block">
                  <ProductVisual visual={p.visuals[0]} />
                  <span className="mt-2 block font-serif text-lg">{p.name}</span>
                  <span className="text-sm text-cocoa">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
