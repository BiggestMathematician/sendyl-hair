"use client";

import Link from "@/i18n/link";
import { Brand } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";

export default function NotFound() {
  const { t } = useI18n();
  const n = t.common.notFound;
  return (
    <div className="container-luxe flex flex-col items-center py-28 text-center">
      <Brand shape="mark" decorative className="w-28 text-mocha" />
      <p className="eyebrow mt-8">{n.eyebrow}</p>
      <h1 className="mt-4 text-5xl">{n.title}</h1>
      <p className="mt-4 text-cocoa">{n.text}</p>
      <Link href="/" className={`${buttonVariants()} mt-10`}>{n.back}</Link>
    </div>
  );
}
