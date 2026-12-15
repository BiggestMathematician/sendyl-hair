import type { Metadata } from "next";
import Link from "@/i18n/link";
import { Brand } from "@/components/brand/logo";
import { ContentPage, rich } from "@/components/layout/content-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/a-propos">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.about.metaTitle, description: t.pages.about.description, alternates: alternates(locale, "/a-propos/") };
}

export default async function Page({ params }: PageProps<"/[locale]/a-propos">) {
  const { t } = await getI18n(params);
  const p = t.pages.about;
  return (
    <ContentPage title={p.title} eyebrow={p.eyebrow} href="/a-propos/" intro={p.intro}>
      <Brand shape="mark" label={t.home.brand.mark} className="mx-auto mb-12 w-40 text-mocha" />
      {p.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.body?.map((b) => <p key={b}>{rich(b)}</p>)}
          {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
        </section>
      ))}
      <p className="mt-8"><Link href="/perruques/">{p.cta}</Link></p>
    </ContentPage>
  );
}
