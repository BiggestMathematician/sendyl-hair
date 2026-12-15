import type { Metadata } from "next";
import { ContentPage, rich } from "@/components/layout/content-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/cgv">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.terms.title, description: t.pages.terms.description, alternates: alternates(locale, "/cgv/") };
}

export default async function Page({ params }: PageProps<"/[locale]/cgv">) {
  const { t } = await getI18n(params);
  const p = t.pages.terms;
  return (
    <ContentPage title={p.title} href="/cgv/" intro={p.intro}>
      {p.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.body?.map((b) => <p key={b}>{rich(b)}</p>)}
          {s.list && <ul>{s.list.map((l) => <li key={l}>{rich(l)}</li>)}</ul>}
        </section>
      ))}
    </ContentPage>
  );
}
