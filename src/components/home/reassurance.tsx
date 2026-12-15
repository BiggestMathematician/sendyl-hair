import { Lock, PackageCheck, RotateCcw, Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/fr";

const icons = [Sparkles, PackageCheck, RotateCcw, Lock];

export function Reassurance({ t }: { t: Dictionary["home"] }) {
  return (
    <section aria-label={t.reassurance.label} className="border-y border-linen">
      <ul className="container-luxe grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
        {t.reassurance.items.map(({ title, text }, i) => {
          const Icon = icons[i];
          return (
            <li key={title} className="flex flex-col items-center px-4 text-center">
              <Icon className="size-6 text-gold-deep" strokeWidth={1.2} aria-hidden />
              <h3 className="mt-4 font-serif text-xl">{title}</h3>
              <p className="mt-1 text-sm text-cocoa">{text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
