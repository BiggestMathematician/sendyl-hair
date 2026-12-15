import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CatalogView, type Preset } from "@/components/shop/catalog-view";

interface ListingPageProps {
  title: string;
  eyebrow: string;
  intro: string;
  href: string;
  preset: Preset;
  wigFilters?: boolean;
  parent?: { href: string; label: string };
}

export function ListingPage({ title, eyebrow, intro, href, preset, wigFilters, parent }: ListingPageProps) {
  return (
    <div className="container-luxe pb-24 pt-8">
      <Breadcrumbs items={[...(parent ? [parent] : []), { href, label: title }]} />
      <header className="mx-auto max-w-2xl py-14 text-center lg:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-5 text-cocoa">{intro}</p>
      </header>
      <Suspense>
        <CatalogView preset={preset} wigFilters={wigFilters} />
      </Suspense>
    </div>
  );
}
