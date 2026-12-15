"use client";

import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductGrid } from "@/components/shop/product-grid";
import { Sheet, SheetContent, SheetFooter, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCatalog } from "@/hooks/use-catalog";
import { labels } from "@/data/catalog";
import { applyFilters, countActive, emptyFilters, lengthBands, parseFilters, serializeFilters, sorts, type FilterState } from "@/lib/filters";
import { formatPrice } from "@/lib/site";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

type ListKey = "longueur" | "couleur" | "texture" | "type" | "lace";

export type Preset = "perruques" | "soins" | "nouveautes" | "meilleures-ventes" | `collection:${string}`;

const presets: Record<string, (p: Product) => boolean> = {
  perruques: (p) => p.category === "perruque",
  soins: (p) => p.category === "soin",
  nouveautes: (p) => !!p.isNew,
  "meilleures-ventes": (p) => !!p.bestSeller,
};

const matches = (preset: Preset) =>
  preset.startsWith("collection:") ? (p: Product) => p.collection === preset.slice(11) : presets[preset];

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-linen py-6">
      <legend className="eyebrow float-left mb-4 w-full">{legend}</legend>
      <div className="clear-both space-y-1">{children}</div>
    </fieldset>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4.5 accent-espresso" />
      {children}
    </label>
  );
}

export function CatalogView({ preset, wigFilters = true }: { preset: Preset; wigFilters?: boolean }) {
  const catalog = useCatalog();
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setFilters(parseFilters(new URLSearchParams(location.search)));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const update = (patch: Partial<FilterState>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const qs = serializeFilters(next);
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  };
  const toggle = (key: ListKey, value: string) =>
    update({ [key]: filters[key].includes(value) ? filters[key].filter((v) => v !== value) : [...filters[key], value] });

  const pool = useMemo(() => catalog.filter(matches(preset)), [catalog, preset]);
  const results = useMemo(() => applyFilters(pool, filters), [pool, filters]);
  const shown = results;
  const maxPrice = Math.max(...pool.map((p) => p.price), 0);
  const colors = [...new Set(pool.filter((p) => p.category === "perruque").map((p) => `${p.color}|${p.colorHex}`))];
  const active = countActive(filters);

  const panel = (
    <div>
      {wigFilters && (
        <>
          <Group legend="Longueur">
            {lengthBands.map((b) => (
              <Check key={b.id} checked={filters.longueur.includes(b.id)} onChange={() => toggle("longueur", b.id)}>{b.label}</Check>
            ))}
          </Group>
          <Group legend="Couleur">
            {colors.map((c) => {
              const [name, hex] = c.split("|");
              return (
                <Check key={name} checked={filters.couleur.includes(name)} onChange={() => toggle("couleur", name)}>
                  <span aria-hidden className="size-4 rounded-full ring-1 ring-linen" style={{ background: hex }} />
                  {name}
                </Check>
              );
            })}
          </Group>
          <Group legend="Texture">
            {Object.entries(labels.texture).map(([k, l]) => (
              <Check key={k} checked={filters.texture.includes(k)} onChange={() => toggle("texture", k)}>{l}</Check>
            ))}
          </Group>
          <Group legend="Type de perruque">
            {Object.entries(labels.wigType).map(([k, l]) => (
              <Check key={k} checked={filters.type.includes(k)} onChange={() => toggle("type", k)}>{l}</Check>
            ))}
          </Group>
          <Group legend="Type de lace">
            {Object.entries(labels.laceType).map(([k, l]) => (
              <Check key={k} checked={filters.lace.includes(k)} onChange={() => toggle("lace", k)}>{l}</Check>
            ))}
          </Group>
        </>
      )}
      <Group legend="Prix">
        <label htmlFor="prix-max" className="flex justify-between text-sm">
          <span>Prix maximum</span>
          <span className="tabular-nums">{formatPrice(filters.prixMax ?? maxPrice)}</span>
        </label>
        <input
          id="prix-max"
          type="range"
          min={10}
          max={maxPrice}
          step={5}
          value={filters.prixMax ?? maxPrice}
          onChange={(e) => update({ prixMax: Number(e.target.value) >= maxPrice ? undefined : Number(e.target.value) })}
          className="mt-3 w-full accent-espresso"
        />
      </Group>
      <Group legend="Disponibilité">
        <Check checked={filters.dispo} onChange={() => update({ dispo: !filters.dispo })}>En stock uniquement</Check>
      </Group>
    </div>
  );

  return (
    <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-12">
      <aside aria-label="Filtres" className="hidden lg:block">{panel}</aside>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-linen pb-4">
          <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setOpen(true)}>
            <SlidersHorizontal aria-hidden /> Filtrer{active > 0 && ` (${active})`}
          </Button>
          <p role="status" className="text-sm text-cocoa">
            {shown.length} produit{shown.length > 1 ? "s" : ""}
          </p>
          <div className="flex items-center gap-3">
            {active > 0 && (
              <button type="button" onClick={() => update({ ...emptyFilters, tri: filters.tri })} className="hidden items-center gap-1 text-sm underline underline-offset-4 sm:flex">
                <X className="size-3.5" aria-hidden /> Effacer les filtres
              </button>
            )}
            <label htmlFor="tri" className="sr-only">Trier par</label>
            <select id="tri" value={filters.tri} onChange={(e) => update({ tri: e.target.value })} className="h-10 border border-input bg-transparent px-3 text-sm">
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
        {shown.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl">Aucun modèle ne correspond</p>
            <Button variant="outline" className="mt-6" onClick={() => update(emptyFilters)}>Réinitialiser les filtres</Button>
          </div>
        ) : (
          <>
            <h2 className="sr-only">Produits</h2>
            <ProductGrid products={shown} priority={4} className={cn("mt-10 lg:grid-cols-3")} />
          </>
        )}
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[90%] bg-ivory p-0">
          <SheetTitle className="px-6 pt-6 font-serif text-2xl">Filtrer</SheetTitle>
          <div className="flex-1 overflow-y-auto px-6">{panel}</div>
          <SheetFooter className="flex-row border-t border-linen px-6">
            <Button variant="outline" className="flex-1" onClick={() => update(emptyFilters)}>Effacer</Button>
            <Button className="flex-1" onClick={() => setOpen(false)}>Voir {shown.length}</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
