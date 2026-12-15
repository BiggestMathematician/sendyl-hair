"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useDb } from "@/stores/db";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const id = useId();
  const { t, locale } = useI18n();
  const subscribe = useDb((s) => s.subscribe);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "exists">("idle");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setStatus(subscribe(email, { m: t.emails, locale }) ? "ok" : "exists");
        setEmail("");
      }}
      className="w-full max-w-md"
    >
      <label htmlFor={id} className="sr-only">{t.shop.newsletter.label}</label>
      <div className={cn("flex items-center border-b", tone === "dark" ? "border-ivory/50" : "border-espresso/50")}>
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.shop.newsletter.placeholder}
          className={cn("h-12 flex-1 bg-transparent text-base outline-none", tone === "dark" ? "placeholder:text-ivory/70" : "placeholder:text-cocoa")}
        />
        <button type="submit" aria-label={t.shop.newsletter.submit} className="grid size-11 place-items-center">
          <ArrowRight className="size-5" strokeWidth={1.4} />
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm">
        {status === "ok" && t.shop.newsletter.ok}
        {status === "exists" && t.shop.newsletter.exists}
      </p>
    </form>
  );
}
