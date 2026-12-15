"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "@/i18n/context";

// Lien interne préfixé automatiquement par la langue courante
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { href: localized } = useI18n();
  const target = typeof href === "string" && href.startsWith("/") && !/^\/(fr|en)(\/|$)/.test(href) ? localized(href) : href;
  return <NextLink href={target} {...props} />;
}
