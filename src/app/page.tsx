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
import { bestSellers, featured, newArrivals } from "@/data/catalog";

export default function Home() {
  return (
    <>
      <Hero />
      <section aria-labelledby="new-title" className="container-luxe py-20 lg:py-28">
        <SectionHeading id="new-title" eyebrow="Tout juste arrivées" title="Nouveautés" href="/nouveautes/" />
        <ProductGrid products={newArrivals.slice(0, 4)} className="mt-12" />
      </section>
      <Signature products={featured} />
      <section aria-labelledby="best-title" className="container-luxe py-20 lg:py-28">
        <SectionHeading id="best-title" eyebrow="Les plus aimées" title="Meilleures ventes" href="/meilleures-ventes/" />
        <Carousel products={bestSellers} label="Meilleures ventes" />
      </section>
      <CollectionsStrip />
      <Universe />
      <CareSection />
      <HomeReviews />
      <Reassurance />
      <section aria-labelledby="newsletter-title" className="container-luxe flex flex-col items-center py-20 text-center lg:py-28">
        <p className="eyebrow">Le cercle SENDYL</p>
        <h2 id="newsletter-title" className="mt-4 text-4xl sm:text-5xl">−10 % sur votre première commande</h2>
        <p className="mt-4 max-w-md text-cocoa">Inscrivez-vous pour recevoir nos nouveautés en avant-première et des conseils d’entretien.</p>
        <div className="mt-8 flex w-full justify-center"><NewsletterForm tone="light" /></div>
      </section>
    </>
  );
}
