"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import { FadeIn } from "@/components/fade-in";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGuestSession } from "@/lib/auth";

export default function AuthPage() {
  const { copy, tx } = useLocale();
  const router = useRouter();
  const { user, login, register } = useGuestSession();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (user) {
    router.replace("/account");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        if (mode === "register") {
          await register(name.trim(), email.trim(), password);
        } else {
          await login(email.trim(), password);
        }
        router.push("/account");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Auth failed");
      }
    });
  }

  return (
    <>
      <PageHero
        title={tx(mode === "login" ? copy.authTitle : copy.authRegisterTitle)}
        support={tx(copy.authSupport)}
        image="/images/ha-long.jpg"
        imageAlt="Ha Long Bay"
        compact
      />
      <section className="relative z-10 mx-auto -mt-8 max-w-md px-4 pb-20 sm:px-6">
        <FadeIn>
          <form
            onSubmit={onSubmit}
            className="space-y-4 rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] sm:p-8"
          >
            {mode === "register" ? (
              <div>
                <Label htmlFor="name">{tx(copy.authName)}</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  className="mt-1.5"
                />
              </div>
            ) : null}
            <div>
              <Label htmlFor="email">{tx(copy.authEmail)}</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="password">{tx(copy.authPassword)}</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
                className="mt-1.5"
              />
            </div>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={pending}>
              {tx(mode === "login" ? copy.authSignIn : copy.authRegister)}
            </Button>
            <p className="text-center text-sm text-[var(--ink-soft)]">
              {tx(mode === "login" ? copy.authNeedAccount : copy.authHaveAccount)}{" "}
              <button
                type="button"
                className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                onClick={() => setMode(mode === "login" ? "register" : "login")}
              >
                {tx(mode === "login" ? copy.authSwitchRegister : copy.authSwitchSignIn)}
              </button>
            </p>
            <p className="text-center text-xs text-[var(--ink-soft)]">
              <Link href="/account" className="hover:underline">
                {tx(copy.navAccount)}
              </Link>
            </p>
          </form>
        </FadeIn>
      </section>
    </>
  );
}
