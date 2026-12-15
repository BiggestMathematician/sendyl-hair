"use client";

import Link from "@/i18n/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ProductVisual } from "@/components/brand/product-visual";
import { useCatalog } from "@/hooks/use-catalog";
import { useI18n } from "@/i18n/context";

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t, price } = useI18n();
  const s = t.home.layout.search;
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
        <DialogTitle className="sr-only">{s.title}</DialogTitle>
        <div className="container-luxe py-8">
          <label htmlFor="site-search" className="eyebrow">{s.label}</label>
          <div className="mt-3 flex items-center gap-3 border-b border-espresso/40 pb-3">
            <Search className="size-5 text-cocoa" aria-hidden strokeWidth={1.4} />
            <input
              id="site-search"
              type="search"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={s.placeholder}
              className="w-full bg-transparent font-serif text-2xl outline-none placeholder:text-cocoa/70 sm:text-3xl"
            />
          </div>
          <p role="status" className="sr-only">{q && s.count(results.length)}</p>
          {q && results.length === 0 && <p className="mt-6 text-cocoa">{s.none(q)}</p>}
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/produit/${p.slug}/`} onClick={() => onOpenChange(false)} className="group block">
                  <ProductVisual visual={p.visuals[0]} />
                  <span className="mt-2 block font-serif text-lg">{p.name}</span>
                  <span className="text-sm text-cocoa">{price(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
