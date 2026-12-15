import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";

export const metadata: Metadata = {
  title: "Soins & accessoires",
  description: "Brume démêlante, shampoing doux, sérum et accessoires pour prolonger la beauté de votre perruque.",
  alternates: { canonical: "/soins/" },
};

export default function Page() {
  return (
    <ListingPage
      title="Soins & accessoires"
      eyebrow="Le rituel SENDYL"
      intro="Des soins pensés pour les fibres premium : démêler, nettoyer, sublimer et préserver."
      href="/soins/"
      preset="soins"
      wigFilters={false}
    />
  );
}
