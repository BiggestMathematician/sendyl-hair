"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { defaultA11y, usePrefs, type A11yPrefs } from "@/stores/prefs";
import { useMounted } from "@/hooks/use-mounted";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

type BoolKey = "contrast" | "spacing" | "links" | "focus";

const toggles: BoolKey[] = ["contrast", "links", "spacing", "focus"];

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
  const { t } = useI18n();
  const c = t.account.a11y;
  const stored = usePrefs();
  const { setA11y, resetA11y } = stored;
  // Rendu serveur avec les valeurs par défaut, puis préférences locales après hydratation
  const a11y = useMounted() ? stored.a11y : defaultA11y;
  const set = <K extends keyof A11yPrefs>(k: K, v: A11yPrefs[K]) => setA11y({ [k]: v } as Partial<A11yPrefs>);
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div>
        <p className="max-w-2xl text-cocoa">
          {c.intro}
        </p>
        <div className="mt-6">
          {toggles.map((k) => (
            <div key={k} className="flex items-center justify-between gap-6 border-b border-linen py-6">
              <div>
                <p id={`a11y-${k}`} className="font-serif text-2xl">{c.toggles[k].title}</p>
                <p className="mt-1 text-sm text-cocoa">{c.toggles[k].text}</p>
              </div>
              <Switch aria-labelledby={`a11y-${k}`} checked={a11y[k]} onCheckedChange={(v) => set(k, v)} />
            </div>
          ))}
          <Choice legend={c.text.legend} value={a11y.text} options={[["md", c.text.md], ["lg", c.text.lg], ["xl", c.text.xl]]} onChange={(v) => set("text", v)} />
          <Choice legend={c.font.legend} value={a11y.font} options={[["brand", c.font.brand], ["legible", c.font.legible]]} onChange={(v) => set("font", v)} />
          <Choice legend={c.motion.legend} value={a11y.motion} options={[["auto", c.motion.auto], ["reduce", c.motion.reduce]]} onChange={(v) => set("motion", v)} />
        </div>
        <Button variant="outline" className="mt-8" onClick={resetA11y}>
          <RotateCcw aria-hidden /> {c.reset}
        </Button>
      </div>
      <aside className="h-fit bg-sand p-6 text-sm">
        <h2 className="font-serif text-2xl">{c.statementTitle}</h2>
        <p className="mt-3 text-cocoa">{c.statement}</p>
        <p className="mt-3 text-cocoa">{c.contact}</p>
      </aside>
    </div>
  );
}
