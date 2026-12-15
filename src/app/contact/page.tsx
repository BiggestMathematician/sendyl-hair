import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { ContactForm } from "@/components/layout/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Une question sur une perruque, une commande ou l'entretien ? Écrivez à SENDYL Hair.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return (
    <ContentPage title="Nous écrire" eyebrow="Contact" href="/contact/" intro="Une question sur un modèle, une commande ou l'entretien ? Nous répondons sous 24 h ouvrées.">
      <ContactForm />
      <h2>Autres moyens</h2>
      <ul>
        <li>E-mail : <span className="todo">[adresse à fournir]</span></li>
        <li>Instagram et TikTok : <span className="todo">[comptes à fournir]</span></li>
      </ul>
    </ContentPage>
  );
}
