import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { JsonLd } from "@/components/seo/json-ld";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.faq.title, description: t.pages.faq.description, alternates: alternates(locale, "/faq/") };
}

export default async function Page({ params }: PageProps<"/[locale]/faq">) {
  const { locale, t } = await getI18n(params);
  const p = t.pages.faq;
  return (
    <ContentPage title={p.title} eyebrow={p.eyebrow} href="/faq/">
      {p.items.map(({ q, a }) => (
        <details key={q} className="group border-b border-linen py-5">
          <summary className="cursor-pointer list-none font-serif text-2xl marker:hidden">{q}</summary>
          <p className="mt-3">{a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: p.items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
    </ContentPage>
  );
}
