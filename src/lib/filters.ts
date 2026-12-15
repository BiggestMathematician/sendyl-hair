import type { Product } from "@/lib/types";

export const lengthBands = [
  { id: "courte", label: "Courte (≤ 14\")", test: (l: number) => l <= 14 },
  { id: "mi-longue", label: "Mi-longue (16–22\")", test: (l: number) => l >= 16 && l <= 22 },
  { id: "longue", label: "Longue (≥ 24\")", test: (l: number) => l >= 24 },
] as const;

export const sorts = [
  { id: "pertinence", label: "Pertinence" },
  { id: "nouveautes", label: "Nouveautés" },
  { id: "prix-asc", label: "Prix croissant" },
  { id: "prix-desc", label: "Prix décroissant" },
] as const;

export interface FilterState {
  longueur: string[];
  couleur: string[];
  texture: string[];
  type: string[];
  lace: string[];
  dispo: boolean;
  prixMax?: number;
  tri: string;
}

export const emptyFilters: FilterState = { longueur: [], couleur: [], texture: [], type: [], lace: [], dispo: false, tri: "pertinence" };

export function parseFilters(params: URLSearchParams): FilterState {
  const list = (k: string) => params.get(k)?.split(",").filter(Boolean) ?? [];
  return {
    longueur: list("longueur"),
    couleur: list("couleur"),
    texture: list("texture"),
    type: list("type"),
    lace: list("lace"),
    dispo: params.get("dispo") === "1",
    prixMax: params.get("prix") ? Number(params.get("prix")) : undefined,
    tri: params.get("tri") ?? "pertinence",
  };
}

export function serializeFilters(f: FilterState) {
  const p = new URLSearchParams();
  for (const k of ["longueur", "couleur", "texture", "type", "lace"] as const) if (f[k].length) p.set(k, f[k].join(","));
  if (f.dispo) p.set("dispo", "1");
  if (f.prixMax) p.set("prix", String(f.prixMax));
  if (f.tri !== "pertinence") p.set("tri", f.tri);
  return p.toString();
}

export function applyFilters(list: Product[], f: FilterState) {
  const out = list.filter((p) => {
    if (f.longueur.length && !f.longueur.some((id) => p.lengthInches && lengthBands.find((b) => b.id === id)?.test(p.lengthInches))) return false;
    if (f.couleur.length && !f.couleur.includes(p.color)) return false;
    if (f.texture.length && !f.texture.includes(p.texture ?? "")) return false;
    if (f.type.length && !f.type.includes(p.wigType ?? "")) return false;
    if (f.lace.length && !f.lace.includes(p.laceType ?? "")) return false;
    if (f.dispo && p.stock <= 0) return false;
    if (f.prixMax && p.price > f.prixMax) return false;
    return true;
  });
  if (f.tri === "prix-asc") out.sort((a, b) => a.price - b.price);
  if (f.tri === "prix-desc") out.sort((a, b) => b.price - a.price);
  if (f.tri === "nouveautes") out.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return out;
}

export const countActive = (f: FilterState) =>
  f.longueur.length + f.couleur.length + f.texture.length + f.type.length + f.lace.length + (f.dispo ? 1 : 0) + (f.prixMax ? 1 : 0);
