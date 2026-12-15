import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/shop/listing-page";
import { collections } from "@/data/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return c ? { title: `Perruques ${c.name.toLowerCase()}`, description: c.description, alternates: { canonical: `/collections/${c.slug}/` } } : {};
}

export default async function Page({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <ListingPage
      title={c.name}
      eyebrow="Collection"
      intro={c.description}
      href={`/collections/${c.slug}/`}
      preset={`collection:${c.slug}`}
      parent={{ href: "/perruques/", label: "Perruques" }}
    />
  );
}
