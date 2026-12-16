"use client";

import { FormEvent, Suspense, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuthModal } from "@/components/auth-modal";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { guestResetPassword } from "@/lib/api";

function ResetPasswordForm() {
  const { copy, tx } = useLocale();
  const router = useRouter();
  const { openAuth } = useAuthModal();
  const params = useSearchParams();
  const token = useMemo(() => params.get("token")?.trim() ?? "", [params]);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  function goSignIn() {
    openAuth("login");
    // Stay on site chrome; home is optional after modal opens.
    router.replace("/");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!token) {
      setError(tx(copy.authResetInvalid));
      return;
    }
    if (password.length < 8) {
      setError(tx(copy.authErrPasswordShort));
      return;
    }
    if (password !== confirm) {
      setError(tx(copy.authPasswordMismatch));
      return;
    }
    startTransition(async () => {
      try {
        await guestResetPassword({ token, password });
        setDone(true);
      } catch (err) {
        const message = err instanceof Error ? err.message : tx(copy.authErrGeneric);
        if (/invalid|expired/i.test(message)) {
          setError(tx(copy.authResetInvalid));
        } else {
          setError(message.trim() || tx(copy.authErrGeneric));
        }
      }
    });
  }

  return (
    <FadeIn>
      <div className="av-marketing-surface mx-auto w-full max-w-md p-5 sm:p-8">
        {done ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[var(--ink)]">{tx(copy.authResetSuccess)}</p>
            <Button
              type="button"
              variant="marketing"
              size="pill"
              className="w-full"
              onClick={goSignIn}
            >
              {tx(copy.authForgotBack)}
            </Button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="space-y-4">
            {!token ? (
              <p className="av-alert" role="alert">
                {tx(copy.authResetInvalid)}
              </p>
            ) : null}
            <div className="space-y-1.5">
              <Label htmlFor="reset-password">{tx(copy.authPassword)}</Label>
              <p
                className={`flex items-center gap-1.5 text-xs font-medium ${
                  password.length === 0
                    ? "text-[var(--ink-soft)]"
                    : password.length >= 8
                      ? "text-emerald-700"
                      : "text-red-700"
                }`}
                aria-live="polite"
              >
                {password.length === 0 ? (
                  <span className="inline-block size-3.5 rounded-full border border-current/30" aria-hidden />
                ) : password.length >= 8 ? (
                  <span aria-hidden>✓</span>
                ) : (
                  <span aria-hidden>✕</span>
                )}
                {tx(copy.authPasswordHint)}
              </p>
              <Input
                id="reset-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!token || pending}
                aria-invalid={password.length > 0 && password.length < 8}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reset-confirm">{tx(copy.authConfirmPassword)}</Label>
              {confirm.length > 0 ? (
                <p
                  className={`flex items-center gap-1.5 text-xs font-medium ${
                    password.length >= 8 && confirm === password
                      ? "text-emerald-700"
                      : "text-red-700"
                  }`}
                  aria-live="polite"
                >
                  {password.length >= 8 && confirm === password ? (
                    <span aria-hidden>✓</span>
                  ) : (
                    <span aria-hidden>✕</span>
                  )}
                  {password.length >= 8 && confirm === password
                    ? tx(copy.authPasswordMatch)
                    : tx(copy.authPasswordMismatch)}
                </p>
              ) : null}
              <Input
                id="reset-confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                disabled={!token || pending}
                aria-invalid={confirm.length > 0 && confirm !== password}
              />
            </div>
            {error ? (
              <p className="av-alert" role="alert">
                {error}
              </p>
            ) : null}
            <Button
              type="submit"
              variant="marketing"
              size="pill"
              className="w-full"
              disabled={!token || pending}
              aria-busy={pending}
            >
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
              {tx(copy.authResetSubmit)}
            </Button>
            <p className="text-center text-sm text-[var(--ink-soft)]">
              <button
                type="button"
                className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                onClick={goSignIn}
              >
                {tx(copy.authForgotBack)}
              </button>
            </p>
          </form>
        )}
      </div>
    </FadeIn>
  );
}

export default function ResetPasswordPage() {
  const { copy, tx } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.authResetTitle)}
        support={tx(copy.authResetSupport)}
        image="/images/stays/da-nang-hero.jpg"
        imageAlt="Da Nang coastline"
        compact
        homeHref="/"
        homeLabel={tx(copy.navHome)}
      />
      <PageContainer as="section" pull>
        <Suspense fallback={<div className="mx-auto min-h-40 w-full max-w-md" />}>
          <ResetPasswordForm />
        </Suspense>
      </PageContainer>
    </>
  );
}
