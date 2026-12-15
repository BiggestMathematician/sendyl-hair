import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";

export const metadata: Metadata = {
  title: "Toutes les perruques",
  description: "Perruques lace front, full lace, glueless et headband en fibre premium : lisses, ondulées, bouclées et coily.",
  alternates: { canonical: "/perruques/" },
};

export default function Page() {
  return (
    <ListingPage
      title="Toutes les perruques"
      eyebrow="La collection"
      intro="Filtrez par longueur, couleur, texture ou type de lace pour trouver le modèle qui vous ressemble."
      href="/perruques/"
      preset="perruques"
    />
  );
}
