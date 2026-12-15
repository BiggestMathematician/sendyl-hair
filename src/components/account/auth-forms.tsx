"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n/context";
import { useDb } from "@/stores/db";
import { cn } from "@/lib/utils";

export function TextField({ label, hint, className, ...props }: React.ComponentProps<"input"> & { label: string; hint?: string }) {
  const id = useId();
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} aria-describedby={hint ? `${id}-hint` : undefined} className="h-11" {...props} />
      {hint && <p id={`${id}-hint`} className="text-xs text-cocoa">{hint}</p>}
    </div>
  );
}

function useSubmit<T>(fn: (data: Record<string, string>) => Promise<T>) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      await fn(Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(false);
    }
  };
  return { error, pending, onSubmit };
}

// Retour à la page d'origine (chemin sans langue), dans la langue courante
const back = (router: ReturnType<typeof useRouter>, href: (path: string) => string) => {
  const target = new URLSearchParams(location.search).get("retour");
  if (target?.startsWith("/")) router.push(href(target));
};

export function AuthForms() {
  const router = useRouter();
  const { locale, t, href } = useI18n();
  const a = t.account;
  const mailer = { m: t.emails, locale };
  const { login, register, requestReset } = useDb();
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [resetSent, setResetSent] = useState(false);
  const loginForm = useSubmit(async (d) => { await login(d.email, d.password, mailer); back(router, href); });
  const registerForm = useSubmit(async (d) => {
    await register({ email: d.email, password: d.password, firstName: d.firstName, lastName: d.lastName, newsletter: !!d.newsletter }, mailer);
    back(router, href);
  });

  if (mode === "forgot")
    return (
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          requestReset(String(new FormData(e.currentTarget).get("email")), (token) => href("/compte/reinitialiser/?token=" + token), mailer);
          setResetSent(true);
        }}
      >
        <h2 className="text-3xl">{a.auth.forgotTitle}</h2>
        <TextField label={a.fields.email} name="email" type="email" required autoComplete="email" />
        <p role="status" className="text-sm">{resetSent && a.auth.resetSent}</p>
        <Button type="submit">{a.auth.sendLink}</Button>
        <button type="button" onClick={() => setMode("login")} className="text-sm underline underline-offset-4">{a.auth.backToLogin}</button>
      </form>
    );

  return (
    <div>
      <div role="tablist" aria-label={a.auth.tabs} className="grid grid-cols-2 border-b border-linen">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={cn("h-12 text-[0.78rem] uppercase tracking-[0.14em]", mode === m ? "border-b-2 border-espresso" : "text-cocoa")}
          >
            {m === "login" ? a.auth.login : a.auth.register}
          </button>
        ))}
      </div>
      {mode === "login" ? (
        <form role="tabpanel" onSubmit={loginForm.onSubmit} className="mt-8 grid gap-5">
          <TextField label={a.fields.email} name="email" type="email" required autoComplete="email" />
          <TextField label={a.fields.password} name="password" type="password" required autoComplete="current-password" />
          <p role="alert" className="text-sm text-destructive">{loginForm.error}</p>
          <Button type="submit" disabled={loginForm.pending}>{a.auth.login}</Button>
          <button type="button" onClick={() => setMode("forgot")} className="text-sm underline underline-offset-4">{a.auth.forgot}</button>
        </form>
      ) : (
        <form role="tabpanel" onSubmit={registerForm.onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
          <TextField label={a.fields.firstName} name="firstName" required autoComplete="given-name" />
          <TextField label={a.fields.lastName} name="lastName" required autoComplete="family-name" />
          <TextField label={a.fields.email} name="email" type="email" required autoComplete="email" className="sm:col-span-2" />
          <TextField label={a.fields.password} name="password" type="password" required minLength={8} autoComplete="new-password" hint={a.fields.passwordHint} className="sm:col-span-2" />
          <label className="flex items-center gap-3 text-sm sm:col-span-2">
            <input type="checkbox" name="newsletter" className="size-4.5 accent-espresso" /> {a.auth.newsletter}
          </label>
          <p role="alert" className="text-sm text-destructive sm:col-span-2">{registerForm.error}</p>
          <Button type="submit" disabled={registerForm.pending} className="sm:col-span-2">{a.auth.create}</Button>
        </form>
      )}
    </div>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token") ?? "";
  const { locale, t, href } = useI18n();
  const a = t.account;
  const resetPassword = useDb((s) => s.resetPassword);
  const form = useSubmit(async (d) => {
    await resetPassword(token, d.password, { m: t.emails, locale });
    router.push(href("/compte/"));
  });
  return (
    <form onSubmit={form.onSubmit} className="grid gap-5">
      <TextField label={a.fields.newPassword} name="password" type="password" required minLength={8} autoComplete="new-password" hint={a.fields.passwordHint} />
      <p role="alert" className="text-sm text-destructive">{form.error}</p>
      <Button type="submit" disabled={form.pending}>{a.auth.save}</Button>
    </form>
  );
}
