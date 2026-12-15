import Link from "@/i18n/link";
import { asset } from "@/lib/site";
import { SectionHeading } from "@/components/shop/section-heading";
import type { Dictionary } from "@/i18n/fr";
import type { Collection } from "@/lib/types";

export function CollectionsStrip({ t, collections }: { t: Dictionary["home"]; collections: Collection[] }) {
  return (
    <section aria-labelledby="collections-title" className="container-luxe py-20 lg:py-28">
      <SectionHeading id="collections-title" eyebrow={t.collections.eyebrow} title={t.collections.title} href="/perruques/" cta={t.collections.cta} />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
        {collections.map((c, i) => (
          <li key={c.slug} className={i === 0 ? "col-span-2 md:col-span-1" : undefined}>
            <Link href={`/collections/${c.slug}/`} className="group relative block aspect-[3/4] overflow-hidden bg-sand">
              <img src={asset(`/textures/${c.tone}-${"abcd"[i % 4]}.webp`)} alt="" loading="lazy" decoding="async" width={800} height={1000} className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-(--ease-luxe) group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                <span className="block font-serif text-3xl">{c.name}</span>
                <span className="mt-1 block text-xs text-ivory/85">{c.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
