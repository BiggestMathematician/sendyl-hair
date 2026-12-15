import Link from "@/i18n/link";
import { Brand } from "@/components/brand/logo";
import type { Dictionary } from "@/i18n/fr";

export function Universe({ t }: { t: Dictionary["home"] }) {
  return (
    <section aria-labelledby="universe-title" className="relative overflow-hidden bg-espresso py-24 text-ivory lg:py-36">
      <Brand shape="mark" decorative className="absolute -right-24 top-1/2 w-[38rem] -translate-y-1/2 text-gold/10 max-lg:hidden" />
      <div className="container-luxe relative max-w-4xl text-center">
        <p className="eyebrow text-gold">{t.universe.eyebrow}</p>
        <h2 id="universe-title" className="mt-6 text-4xl leading-tight sm:text-6xl">
          {t.universe.title}<em className="italic text-[#e8d3ad]">{t.universe.titleEm}</em>
        </h2>
        <div className="hairline mx-auto my-10 w-32" />
        <p className="mx-auto max-w-2xl text-lg text-ivory/85">
          {t.universe.text}
        </p>
        <Link href="/a-propos/" className="mt-10 inline-block text-[0.78rem] uppercase tracking-[0.16em] text-gold underline underline-offset-8">
          {t.universe.cta}
        </Link>
      </div>
    </section>
  );
}
