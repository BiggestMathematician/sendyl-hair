import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Conditions générales de vente", alternates: { canonical: "/cgv/" } };

const sections = ["Objet", "Prix", "Commande", "Paiement (Stripe)", "Livraison", "Droit de rétractation", "Garanties légales", "Service client", "Médiation", "Droit applicable"];

export default function Page() {
  return (
    <ContentPage title="Conditions générales de vente" href="/cgv/" intro="Document à faire valider par un professionnel du droit avant la mise en ligne.">
      {sections.map((s) => (
        <section key={s}>
          <h2>{s}</h2>
          <p><span className="todo">[Contenu à rédiger]</span></p>
        </section>
      ))}
    </ContentPage>
  );
}
