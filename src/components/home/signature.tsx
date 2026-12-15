import Link from "@/i18n/link";
import { ProductVisual } from "@/components/brand/product-visual";
import { Price } from "@/components/shop/price";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/fr";
import type { Product } from "@/lib/types";

// Nos incontournables : mise en page éditoriale
export function Signature({ t, products }: { t: Dictionary["home"]; products: Product[] }) {
  const [hero, ...rest] = products;
  return (
    <section aria-labelledby="signature-title" className="bg-sand py-20 lg:py-28">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Link href={`/produit/${hero.slug}/`} className="group reveal relative block overflow-hidden">
          <ProductVisual visual={hero.visuals[1] ?? hero.visuals[0]} index={1} className="transition-transform duration-[1.4s] group-hover:scale-[1.03]" />
          <span className="sr-only">{t.signature.discover(hero.name)}</span>
        </Link>
        <div>
          <p className="eyebrow">{t.signature.eyebrow}</p>
          <h2 id="signature-title" className="mt-4 text-5xl sm:text-6xl">
            {hero.name}, <em className="italic text-mocha-deep">{t.signature.titleEm}</em>
          </h2>
          <p className="mt-6 max-w-lg text-cocoa">{hero.description}</p>
          <div className="mt-8 flex items-center gap-6">
            <Link href={`/produit/${hero.slug}/`} className={buttonVariants()}>{t.signature.discover(hero.name)}</Link>
            <Price price={hero.price} compareAt={hero.compareAtPrice} className="font-serif text-2xl" />
          </div>
          <ul className="mt-14 divide-y divide-linen border-y border-linen">
            {rest.slice(0, 3).map((p) => (
              <li key={p.id}>
                <Link href={`/produit/${p.slug}/`} className="group flex items-center gap-5 py-4">
                  <ProductVisual visual={p.visuals[0]} className="w-16" />
                  <span className="flex-1">
                    <span className="block font-serif text-2xl transition-colors group-hover:text-mocha-deep">{p.name}</span>
                    <span className="text-sm text-cocoa">{p.shortDescription}</span>
                  </span>
                  <Price price={p.price} compareAt={p.compareAtPrice} className="text-sm" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
