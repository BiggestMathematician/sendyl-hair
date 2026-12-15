import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "Pose, entretien, tailles, livraison et retours : toutes les réponses sur les perruques SENDYL Hair.",
  alternates: { canonical: "/faq/" },
};

const faq = [
  ["Qu'est-ce qu'une fibre premium ?", "Une fibre synthétique haut de gamme, douce et résistante à la chaleur (jusqu'à 150 °C), au rendu proche du cheveu naturel."],
  ["Quelle est la différence entre lace front, full lace et glueless ?", "La lace front couvre l'avant du crâne pour une ligne naturelle, la full lace couvre toute la tête pour toutes les coiffures, et la glueless se pose sans colle grâce à ses peignes et sa bande élastique."],
  ["Comment choisir ma taille ?", "Nos bonnets moyens (55 cm) conviennent à la majorité des tours de tête et sont ajustables. Mesurez votre tour de tête au niveau de la ligne frontale et de la nuque."],
  ["Comment entretenir ma perruque ?", "Démêlez avec une brosse à picots larges, lavez toutes les 10 à 15 utilisations avec un shampoing doux et séchez à l'air libre sur un support."],
  ["Quels sont les délais de livraison ?", "Point relais 3 à 5 jours, domicile 2 à 3 jours, express 24 h. Les commandes sont expédiées sous 24 h ouvrées."],
  ["Puis-je retourner une perruque ?", "Oui, sous 14 jours, si elle n'a pas été portée et qu'elle est renvoyée dans son emballage d'origine avec son filet de protection."],
];

export default function Page() {
  return (
    <ContentPage title="Questions fréquentes" eyebrow="Aide" href="/faq/">
      {faq.map(([q, a]) => (
        <details key={q} className="group border-b border-linen py-5">
          <summary className="cursor-pointer list-none font-serif text-2xl marker:hidden">{q}</summary>
          <p className="mt-3">{a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
    </ContentPage>
  );
}
