"use client";

import Link from "@/i18n/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  id?: string;
  href?: string;
  cta?: string;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, id, href, cta, className, as: H = "h2" }: SectionHeadingProps) {
  const { t } = useI18n();
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <H id={id} className="text-4xl sm:text-5xl">{title}</H>
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-2 text-[0.78rem] uppercase tracking-[0.14em]">
          <span className="link-underline">{cta ?? t.shop.seeAll}</span>
          <span className="sr-only">{t.shop.ctaContext(title)}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden strokeWidth={1.4} />
        </Link>
      )}
    </div>
  );
}
