"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TextField } from "@/components/account/auth-forms";
import { useI18n } from "@/i18n/context";

export function ContactForm() {
  const f = useI18n().t.home.layout.contactForm;
  const id = useId();
  const [sent, setSent] = useState(false);
  if (sent) return <p role="status" className="bg-sand p-6">{f.sent}</p>;
  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <TextField label={f.name} name="name" required autoComplete="name" />
      <TextField label={f.email} name="email" type="email" required autoComplete="email" />
      <TextField label={f.order} name="order" className="sm:col-span-2" hint={f.optional} />
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor={id}>{f.message}</Label>
        <Textarea id={id} name="message" required rows={6} />
      </div>
      <Button type="submit" className="w-fit">{f.submit}</Button>
    </form>
  );
}
