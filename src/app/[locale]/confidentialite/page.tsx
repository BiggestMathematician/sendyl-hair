import type { Metadata } from "next";
import { ContentPage, rich } from "@/components/layout/content-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/confidentialite">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.privacy.title, description: t.pages.privacy.description, alternates: alternates(locale, "/confidentialite/") };
}

export default async function Page({ params }: PageProps<"/[locale]/confidentialite">) {
  const { t } = await getI18n(params);
  const p = t.pages.privacy;
  return (
    <ContentPage title={p.title} href="/confidentialite/">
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
