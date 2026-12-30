"use client";

import { FormEvent, Suspense, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { useAuthModal } from "@/components/auth-modal";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { guestResetPassword } from "@/lib/api";
import {
  passwordRuleStates,
  passwordStrengthOk,
  type PasswordRuleId,
} from "@/lib/password-rules";
import { cn } from "@/lib/utils";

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
    router.replace("/");
  }

  function ruleLabel(id: PasswordRuleId) {
    switch (id) {
      case "length":
        return tx(copy.authPasswordRuleLength);
      case "lower":
        return tx(copy.authPasswordRuleLower);
      case "upper":
        return tx(copy.authPasswordRuleUpper);
      case "digit":
        return tx(copy.authPasswordRuleDigit);
      case "special":
        return tx(copy.authPasswordRuleSpecial);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!token) {
      setError(tx(copy.authResetInvalid));
      return;
    }
    if (!passwordStrengthOk(password)) {
      setError(tx(copy.authErrPasswordWeak));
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
        } else if (/^Password must be at least \d+ characters/.test(message)) {
          // Length configured by an admin; the default hint only mentions 8 characters.
          setError(message);
        } else if (/upper|lower|number|symbol|password/i.test(message)) {
          setError(tx(copy.authErrPasswordWeak));
        } else {
          setError(message.trim() || tx(copy.authErrGeneric));
        }
      }
    });
  }

  const rules = passwordRuleStates(password);
  const matchOk = confirm.length > 0 && passwordStrengthOk(password) && confirm === password;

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
              <Input
                id="reset-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!token || pending}
                aria-invalid={password.length > 0 && !passwordStrengthOk(password)}
                className={cn(
                  password.length > 0 && passwordStrengthOk(password) && "border-emerald-500/50",
                  password.length > 0 && !passwordStrengthOk(password) && "border-red-400/60",
                )}
              />
              <ul className="mt-2 space-y-1" aria-live="polite">
                {rules.map((rule) => {
                  const tone =
                    password.length === 0
                      ? "text-[var(--ink-soft)]"
                      : rule.ok
                        ? "text-emerald-700"
                        : "text-red-700";
                  return (
                    <li key={rule.id} className={cn("flex items-center gap-1.5 text-xs font-medium", tone)}>
                      {password.length === 0 ? (
                        <span className="inline-block size-3.5 rounded-full border border-current/30" aria-hidden />
                      ) : rule.ok ? (
                        <Check className="size-3.5 shrink-0" aria-hidden />
                      ) : (
                        <X className="size-3.5 shrink-0" aria-hidden />
                      )}
                      {ruleLabel(rule.id)}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reset-confirm">{tx(copy.authConfirmPassword)}</Label>
              <Input
                id="reset-confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                disabled={!token || pending}
                aria-invalid={confirm.length > 0 && !matchOk}
              />
              {confirm.length > 0 ? (
                <p
                  className={cn(
                    "mt-2 flex items-center gap-1.5 text-xs font-medium",
                    matchOk ? "text-emerald-700" : "text-red-700",
                  )}
                  aria-live="polite"
                >
                  {matchOk ? (
                    <Check className="size-3.5 shrink-0" aria-hidden />
                  ) : (
                    <X className="size-3.5 shrink-0" aria-hidden />
                  )}
                  {matchOk ? tx(copy.authPasswordMatch) : tx(copy.authPasswordMismatch)}
                </p>
              ) : null}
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
  const { copy, tx, locale } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.authResetTitle)}
        support={tx(copy.authResetSupport)}
        image="/images/stays/da-nang-hero.jpg"
        imageAlt={localeAlt(locale, "Da Nang coastline", "ဒါနန်း ကမ်းရိုးတန်း", "Bờ biển Đà Nẵng")}
        compact
        homeHref="/"
        homeLabel={tx(copy.backToHome)}
      />
      <PageContainer as="section" pull>
        <Suspense fallback={<div className="mx-auto min-h-40 w-full max-w-md" />}>
          <ResetPasswordForm />
        </Suspense>
      </PageContainer>
    </>
  );
}
