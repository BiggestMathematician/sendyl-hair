import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Confidentialité & cookies", alternates: { canonical: "/confidentialite/" } };

export default function Page() {
  return (
    <ContentPage title="Confidentialité & cookies" href="/confidentialite/">
      <h2>Données collectées</h2>
      <p>Nous collectons uniquement les données nécessaires au traitement de vos commandes, à la gestion de votre compte et, avec votre accord, à l’envoi de la newsletter.</p>
      <h2>Paiement</h2>
      <p>Les paiements sont traités par Stripe. Vos données bancaires ne transitent jamais par nos serveurs.</p>
      <h2>Cookies</h2>
      <p>Ce site n’utilise aucun cookie publicitaire ni traceur tiers. Seul le stockage local strictement nécessaire (panier, préférences d’accessibilité, session) est utilisé.</p>
      <h2>Vos droits</h2>
      <p>Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement et de portabilité. <span className="todo">[Adresse de contact DPO à fournir]</span></p>
    </ContentPage>
  );
}
