import { Breadcrumbs } from "@/components/layout/breadcrumbs";

interface ContentPageProps {
  title: string;
  eyebrow?: string;
  href: string;
  intro?: string;
  children: React.ReactNode;
}

export function ContentPage({ title, eyebrow, href, intro, children }: ContentPageProps) {
  return (
    <div className="container-luxe pb-24 pt-8">
      <Breadcrumbs items={[{ href, label: title }]} />
      <header className="mx-auto max-w-3xl py-14 text-center">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-4 text-5xl sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 text-cocoa">{intro}</p>}
      </header>
      <div className="prose-luxe mx-auto max-w-3xl">{children}</div>
    </div>
  );
}

// Surligne les champs à compléter, notés entre crochets
export const rich = (s: string) => s.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith("[") ? <span key={i} className="todo">{p}</span> : p));
