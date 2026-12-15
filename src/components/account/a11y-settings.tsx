"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { defaultA11y, usePrefs, type A11yPrefs } from "@/stores/prefs";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

type BoolKey = "contrast" | "spacing" | "links" | "focus";

const toggles: { key: BoolKey; title: string; text: string }[] = [
  { key: "contrast", title: "Contraste renforcé", text: "Texte noir sur fond blanc, bordures plus marquées." },
  { key: "links", title: "Souligner les liens", text: "Tous les liens sont soulignés pour être repérés facilement." },
  { key: "spacing", title: "Espacement du texte", text: "Interlignage, espacement des lettres et des mots augmentés." },
  { key: "focus", title: "Focus très visible", text: "Contour épais autour de l'élément actif au clavier." },
];

function Choice<T extends string>({ legend, value, options, onChange }: { legend: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <fieldset className="border-b border-linen py-6">
      <legend className="font-serif text-2xl">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map(([v, label]) => (
          <label key={v} className={cn("cursor-pointer border px-4 py-2.5 text-sm has-[:focus-visible]:outline-2", value === v ? "border-espresso bg-espresso text-ivory" : "border-input")}>
            <input type="radio" name={legend} value={v} checked={value === v} onChange={() => onChange(v)} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function A11ySettings() {
  const stored = usePrefs();
  const { setA11y, resetA11y } = stored;
  // Rendu serveur avec les valeurs par défaut, puis préférences locales après hydratation
  const a11y = useMounted() ? stored.a11y : defaultA11y;
  const set = <K extends keyof A11yPrefs>(k: K, v: A11yPrefs[K]) => setA11y({ [k]: v } as Partial<A11yPrefs>);
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div>
        <p className="max-w-2xl text-cocoa">
          Ces réglages, conformes aux recommandations du RGAA, s’appliquent uniquement sur cet appareil et sont conservés d’une visite à l’autre.
        </p>
        <div className="mt-6">
          {toggles.map((t) => (
            <div key={t.key} className="flex items-center justify-between gap-6 border-b border-linen py-6">
              <div>
                <p id={`a11y-${t.key}`} className="font-serif text-2xl">{t.title}</p>
                <p className="mt-1 text-sm text-cocoa">{t.text}</p>
              </div>
              <Switch aria-labelledby={`a11y-${t.key}`} checked={a11y[t.key]} onCheckedChange={(v) => set(t.key, v)} />
            </div>
          ))}
          <Choice legend="Taille du texte" value={a11y.text} options={[["md", "Standard"], ["lg", "Grande"], ["xl", "Très grande"]]} onChange={(v) => set("text", v)} />
          <Choice legend="Police" value={a11y.font} options={[["brand", "Police de la marque"], ["legible", "Police très lisible"]]} onChange={(v) => set("font", v)} />
          <Choice legend="Animations" value={a11y.motion} options={[["auto", "Selon mon système"], ["reduce", "Réduire les animations"]]} onChange={(v) => set("motion", v)} />
        </div>
        <Button variant="outline" className="mt-8" onClick={resetA11y}>
          <RotateCcw aria-hidden /> Rétablir l’affichage par défaut
        </Button>
      </div>
      <aside className="h-fit bg-sand p-6 text-sm">
        <h2 className="font-serif text-2xl">Déclaration d’accessibilité</h2>
        <p className="mt-3 text-cocoa">
          SENDYL Hair s’engage à rendre son site accessible conformément au RGAA 4.1. Navigation au clavier, lecteurs d’écran, textes alternatifs
          et contrastes conformes AA sont pris en charge par défaut.
        </p>
        <p className="mt-3 text-cocoa">Un défaut d’accessibilité ? Écrivez-nous via la page contact.</p>
      </aside>
    </div>
  );
}
