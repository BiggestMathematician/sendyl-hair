import type { Metadata } from "next";
import { ContentPage, rich } from "@/components/layout/content-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/mentions-legales">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.legal.title, description: t.pages.legal.description, alternates: alternates(locale, "/mentions-legales/") };
}

export default async function Page({ params }: PageProps<"/[locale]/mentions-legales">) {
  const { t } = await getI18n(params);
  const p = t.pages.legal;
  return (
    <ContentPage title={p.title} href="/mentions-legales/">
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
