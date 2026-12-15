import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { CollectionsStrip } from "@/components/home/collections-strip";
import { Signature } from "@/components/home/signature";
import { Carousel } from "@/components/home/carousel";
import { Universe } from "@/components/home/universe";
import { CareSection } from "@/components/home/care";
import { HomeReviews } from "@/components/home/reviews";
import { Reassurance } from "@/components/home/reassurance";
import { ProductGrid } from "@/components/shop/product-grid";
import { SectionHeading } from "@/components/shop/section-heading";
import { NewsletterForm } from "@/components/shop/newsletter-form";
import { getCollections, shop } from "@/data/catalog";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await getI18n(params);
  return { alternates: alternates(locale, "/") };
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale, t } = await getI18n(params);
  const { newArrivals, featured, bestSellers } = shop(locale);
  return (
    <>
      <Hero t={t.home} />
      <section aria-labelledby="new-title" className="container-luxe py-20 lg:py-28">
        <SectionHeading id="new-title" eyebrow={t.home.newArrivals.eyebrow} title={t.home.newArrivals.title} href="/nouveautes/" />
        <ProductGrid products={newArrivals.slice(0, 4)} className="mt-12" />
      </section>
      <Signature t={t.home} products={featured} />
      <section aria-labelledby="best-title" className="container-luxe py-20 lg:py-28">
        <SectionHeading id="best-title" eyebrow={t.home.bestSellers.eyebrow} title={t.home.bestSellers.title} href="/meilleures-ventes/" />
        <Carousel products={bestSellers} label={t.home.bestSellers.title} />
      </section>
      <CollectionsStrip t={t.home} collections={getCollections(locale)} />
      <Universe t={t.home} />
      <CareSection />
      <HomeReviews />
      <Reassurance t={t.home} />
      <section aria-labelledby="newsletter-title" className="container-luxe flex flex-col items-center py-20 text-center lg:py-28">
        <p className="eyebrow">{t.home.newsletter.eyebrow}</p>
        <h2 id="newsletter-title" className="mt-4 text-4xl sm:text-5xl">{t.home.newsletter.title}</h2>
        <p className="mt-4 max-w-md text-cocoa">{t.home.newsletter.text}</p>
        <div className="mt-8 flex w-full justify-center"><NewsletterForm tone="light" /></div>
      </section>
    </>
  );
}
