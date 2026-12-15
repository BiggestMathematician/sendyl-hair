import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { ContactForm } from "@/components/layout/contact-form";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.home.contact.meta.title, description: t.home.contact.meta.description, alternates: alternates(locale, "/contact/") };
}

export default async function Page({ params }: PageProps<"/[locale]/contact">) {
  const { t } = await getI18n(params);
  const c = t.home.contact;
  return (
    <ContentPage title={c.title} eyebrow={c.eyebrow} href="/contact/" intro={c.intro}>
      <ContactForm />
      <h2>{c.other}</h2>
      <ul>
        <li>{c.email}<span className="todo">{c.emailTodo}</span></li>
        <li>{c.social}<span className="todo">{c.socialTodo}</span></li>
      </ul>
    </ContentPage>
  );
}
