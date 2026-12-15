import Link from "@/i18n/link";
import { CreditCard, Lock, RotateCcw, Truck } from "lucide-react";
import { Brand } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/shop/newsletter-form";
import { footerNav } from "@/components/layout/nav-data";
import type { Dictionary } from "@/i18n/fr";

// Composant serveur : le dictionnaire vient de la mise en page
export function Footer({ t }: { t: Dictionary }) {
  const f = t.common.footer;
  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-luxe grid gap-14 py-16 lg:grid-cols-[1.2fr_2fr] lg:py-24">
        <div>
          <Brand shape="mark" decorative className="w-24 text-gold" />
          <Brand label={t.home.brand.wordmark} className="mt-6 w-56 text-ivory" />
          <Brand shape="tagline" decorative className="mt-3 w-52 text-ivory/70" />
          <p className="mt-10 eyebrow text-gold">{f.circle}</p>
          <p className="mt-2 max-w-sm text-sm text-ivory/80">{f.circleText}</p>
          <div className="mt-4"><NewsletterForm /></div>
        </div>
        <nav aria-label={f.label} className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {footerNav(t).map((col) => (
            <div key={col.title}>
              <h2 className="eyebrow text-gold">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-sm text-ivory/85">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-ivory/15">
        <div className="container-luxe flex flex-col gap-6 py-8 text-xs text-ivory/75 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li className="flex items-center gap-2"><Lock className="size-3.5" aria-hidden /> {f.securePayment}</li>
            <li className="flex items-center gap-2"><CreditCard className="size-3.5" aria-hidden /> {f.methods}</li>
            <li className="flex items-center gap-2"><Truck className="size-3.5" aria-hidden /> {f.tracked}</li>
            <li className="flex items-center gap-2"><RotateCcw className="size-3.5" aria-hidden /> {f.returns}</li>
          </ul>
          <p>© {new Date().getFullYear()} SENDYL Hair. {f.rights}</p>
        </div>
      </div>
    </footer>
  );
}
