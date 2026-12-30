"use client";

import {
  createContext,
  FormEvent,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Check, Eye, EyeOff, Loader2, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { guestForgotPassword } from "@/lib/api";
import { useGuestSession } from "@/lib/auth";
import {
  passwordRuleStates,
  passwordStrengthOk,
  type PasswordRuleId,
} from "@/lib/password-rules";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "register";
type AuthPanel = AuthMode | "forgot";

type FieldKey = "name" | "email" | "phone" | "password" | "confirmPassword" | "terms";

type FieldErrors = Partial<Record<FieldKey, string>>;

type AuthModalContextValue = {
  open: boolean;
  mode: AuthMode;
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function phoneDigits(value: string) {
  return value.replace(/[^\d]/g, "");
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");

  const openAuth = useCallback((next: AuthMode = "login") => {
    setMode(next);
    setOpen(true);
  }, []);

  const closeAuth = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, mode, openAuth, closeAuth }),
    [open, mode, openAuth, closeAuth],
  );

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <AuthModal
        open={open}
        mode={mode}
        onModeChange={setMode}
        onOpenChange={setOpen}
      />
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error("useAuthModal must be used within AuthModalProvider");
  }
  return ctx;
}

function AuthModal({
  open,
  mode,
  onModeChange,
  onOpenChange,
}: {
  open: boolean;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onOpenChange: (open: boolean) => void;
}) {
  const { copy, tx } = useLocale();
  const router = useRouter();
  const { user, login, register } = useGuestSession();
  const [panel, setPanel] = useState<AuthPanel>(mode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs form state with its inputs
    setPanel(mode);
    setForgotSent(false);
    setFieldErrors({});
    setFormError(null);
    setShowPassword(false);
    setShowConfirm(false);
  }, [open, mode]);

  useEffect(() => {
    if (open && user) {
      onOpenChange(false);
    }
  }, [open, user, onOpenChange]);

  function resetForm() {
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setAcceptedTerms(false);
    setForgotSent(false);
    setFieldErrors({});
    setFormError(null);
  }

  function switchMode(next: AuthMode) {
    onModeChange(next);
    setPanel(next);
    setForgotSent(false);
    setFieldErrors({});
    setFormError(null);
  }

  function clearFieldError(key: FieldKey) {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function mapApiError(message: string) {
    const lower = message.toLowerCase();
    if (lower.includes("invalid email or password") || lower.includes("invalid credentials")) {
      return tx(copy.authErrInvalidCredentials);
    }
    if (lower.includes("already registered") || lower.includes("email exists")) {
      return tx(copy.authErrEmailTaken);
    }
    return message.trim() || tx(copy.authErrGeneric);
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedEmail) next.email = tx(copy.authErrEmailRequired);
    else if (!EMAIL_RE.test(trimmedEmail)) next.email = tx(copy.authErrEmailInvalid);

    if (panel === "forgot") return next;

    if (panel === "register") {
      if (!trimmedName) next.name = tx(copy.authErrNameRequired);
    }

    if (panel === "register" && trimmedPhone && phoneDigits(trimmedPhone).length < 8) {
      next.phone = tx(copy.authErrPhoneInvalid);
    }

    if (!password) next.password = tx(copy.authErrPasswordRequired);
    else if (panel === "register" && !passwordStrengthOk(password)) {
      next.password = tx(copy.authErrPasswordWeak);
    } else if (panel === "login" && password.length < 8) {
      next.password = tx(copy.authErrPasswordShort);
    }

    if (panel === "register") {
      if (!confirmPassword) next.confirmPassword = tx(copy.authErrConfirmRequired);
      else if (password !== confirmPassword) next.confirmPassword = tx(copy.authPasswordMismatch);
      if (!acceptedTerms) next.terms = tx(copy.authTermsRequired);
    }

    return next;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    const nextErrors = validate();
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    startTransition(async () => {
      try {
        if (panel === "forgot") {
          await guestForgotPassword({ email: email.trim() });
          setForgotSent(true);
          return;
        }
        if (panel === "register") {
          await register(name.trim(), email.trim(), password, phone.trim() || undefined);
        } else {
          await login(email.trim(), password);
        }
        resetForm();
        onOpenChange(false);
        router.push("/account");
      } catch (err) {
        const message = err instanceof Error ? err.message : tx(copy.authErrGeneric);
        const mapped = mapApiError(message);
        if (/already registered|email exists/i.test(message)) {
          setFieldErrors({ email: mapped });
        } else if (/invalid email or password|invalid credentials/i.test(message)) {
          setFieldErrors({
            email: mapped,
            password: mapped,
          });
          setFormError(mapped);
        } else {
          setFormError(mapped);
        }
      }
    });
  }

  const title =
    panel === "forgot"
      ? tx(copy.authForgotTitle)
      : panel === "login"
        ? tx(copy.authTitle)
        : tx(copy.authRegisterTitle);
  const support =
    panel === "forgot"
      ? tx(copy.authForgotSupport)
      : panel === "login"
        ? tx(copy.authSupport)
        : tx(copy.authRegisterSupport);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) resetForm();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-[var(--jade-deep)]/45 backdrop-blur-[2px] transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className={cn(
            "fixed top-1/2 left-1/2 z-[61] flex max-h-[min(90svh,720px)] w-[min(100%-1.5rem,26rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white shadow-[0_28px_80px_-36px_rgba(18,63,54,0.55)] outline-none",
            "transition-all duration-200 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0",
          )}
          style={{ margin: 0 }}
        >
          <div className="relative border-b border-[var(--ink-soft)]/10 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--mist)_70%,white)_0%,white_100%)] px-5 pt-5 pb-4">
            <Dialog.Close
              className="absolute top-3.5 right-3.5 flex size-9 items-center justify-center rounded-full text-[var(--ink-soft)] transition-colors hover:bg-black/5 hover:text-[var(--ink)]"
              aria-label={tx(copy.authClose)}
            >
              <X className="size-4" aria-hidden />
            </Dialog.Close>
            <div className="flex items-center gap-3 pr-8">
              <BrandMark size={44} />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
                  {copy.brandMark}
                </p>
                <Dialog.Title className="mt-0.5 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--jade-deep)]">
                  {title}
                </Dialog.Title>
                <Dialog.Description className="mt-0.5 text-sm text-[var(--ink-soft)]">
                  {support}
                </Dialog.Description>
              </div>
            </div>

            {panel !== "forgot" ? (
              <div
                className="mt-4 grid grid-cols-2 rounded-full bg-white/90 p-1 ring-1 ring-[var(--lagoon)]/15"
                role="tablist"
                aria-label={tx(copy.authTabsLabel)}
              >
                {(["login", "register"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={panel === tab}
                    className={cn(
                      "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                      panel === tab
                        ? "bg-[var(--jade-deep)] text-white shadow-sm"
                        : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
                    )}
                    onClick={() => switchMode(tab)}
                  >
                    {tx(tab === "login" ? copy.authSignIn : copy.authRegister)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form
            noValidate
            onSubmit={onSubmit}
            className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-5"
          >
            <div className="space-y-4">
              {panel === "forgot" ? (
                forgotSent ? (
                  <p className="rounded-xl border border-[var(--jade)]/15 bg-[var(--mist)]/50 px-3 py-3 text-sm leading-relaxed text-[var(--ink)]">
                    {tx(copy.authForgotSent)}
                  </p>
                ) : (
                  <Field
                    id="auth-forgot-email"
                    label={tx(copy.authEmail)}
                    type="email"
                    value={email}
                    onChange={(value) => {
                      setEmail(value);
                      clearFieldError("email");
                      setFormError(null);
                    }}
                    autoComplete="email"
                    error={fieldErrors.email}
                  />
                )
              ) : (
                <>
                  {panel === "register" ? (
                    <>
                      <Field
                        id="auth-name"
                        label={tx(copy.authName)}
                        value={name}
                        onChange={(value) => {
                          setName(value);
                          clearFieldError("name");
                        }}
                        autoComplete="name"
                        error={fieldErrors.name}
                      />
                      <Field
                        id="auth-phone"
                        label={tx(copy.authPhone)}
                        hint={tx(copy.authPhoneHint)}
                        type="tel"
                        value={phone}
                        onChange={(value) => {
                          setPhone(value);
                          clearFieldError("phone");
                        }}
                        autoComplete="tel"
                        error={fieldErrors.phone}
                      />
                    </>
                  ) : null}

                  <Field
                    id="auth-email"
                    label={tx(copy.authEmail)}
                    type="email"
                    value={email}
                    onChange={(value) => {
                      setEmail(value);
                      clearFieldError("email");
                      setFormError(null);
                    }}
                    autoComplete="email"
                    error={fieldErrors.email}
                  />

                  <PasswordField
                    id="auth-password"
                    label={tx(copy.authPassword)}
                    ruleChecklist={
                      panel === "register"
                        ? {
                            active: password.length > 0,
                            items: passwordRuleStates(password).map((rule) => ({
                              id: rule.id,
                              ok: rule.ok,
                              label: passwordRuleLabel(rule.id, tx, copy),
                            })),
                          }
                        : undefined
                    }
                    value={password}
                    onChange={(value) => {
                      setPassword(value);
                      clearFieldError("password");
                      setFormError(null);
                    }}
                    autoComplete={panel === "login" ? "current-password" : "new-password"}
                    show={showPassword}
                    onToggleShow={() => setShowPassword((v) => !v)}
                    showLabel={tx(copy.authShowPassword)}
                    hideLabel={tx(copy.authHidePassword)}
                    error={fieldErrors.password}
                  />
                  {panel === "login" ? (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="text-sm font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                        onClick={() => {
                          setPanel("forgot");
                          setForgotSent(false);
                          setFieldErrors({});
                          setFormError(null);
                        }}
                      >
                        {tx(copy.authForgotPassword)}
                      </button>
                    </div>
                  ) : null}

                  {panel === "register" ? (
                    <>
                      <PasswordField
                        id="auth-confirm"
                        label={tx(copy.authConfirmPassword)}
                        ruleChecklist={{
                          active: confirmPassword.length > 0,
                          items: [
                            {
                              id: "match",
                              ok:
                                confirmPassword.length > 0 &&
                                passwordStrengthOk(password) &&
                                confirmPassword === password,
                              label:
                                confirmPassword.length > 0 && confirmPassword === password
                                  ? tx(copy.authPasswordMatch)
                                  : tx(copy.authPasswordMismatch),
                            },
                          ],
                        }}
                        value={confirmPassword}
                        onChange={(value) => {
                          setConfirmPassword(value);
                          clearFieldError("confirmPassword");
                        }}
                        autoComplete="new-password"
                        show={showConfirm}
                        onToggleShow={() => setShowConfirm((v) => !v)}
                        showLabel={tx(copy.authShowPassword)}
                        hideLabel={tx(copy.authHidePassword)}
                        error={fieldErrors.confirmPassword}
                      />
                      <div>
                        <label className="flex items-start gap-2.5 text-sm text-[var(--ink-soft)]">
                          <input
                            id="auth-terms"
                            type="checkbox"
                            checked={acceptedTerms}
                            onChange={(event) => {
                              setAcceptedTerms(event.target.checked);
                              clearFieldError("terms");
                            }}
                            aria-invalid={Boolean(fieldErrors.terms)}
                            aria-describedby={fieldErrors.terms ? "auth-terms-error" : undefined}
                            className="mt-1 size-4 rounded border-[var(--ink-soft)]/30 text-[var(--jade-deep)] accent-[var(--jade-deep)]"
                          />
                          <span>
                            {tx(copy.authTermsIntro)}
                            <Link
                              href="/terms"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                              onClick={(event) => event.stopPropagation()}
                            >
                              {tx(copy.footerTerms)}
                            </Link>
                            {tx(copy.authTermsJoin)}
                            <Link
                              href="/privacy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                              onClick={(event) => event.stopPropagation()}
                            >
                              {tx(copy.footerPrivacy)}
                            </Link>
                            {tx(copy.authTermsEnd)}
                          </span>
                        </label>
                        {fieldErrors.terms ? (
                          <p id="auth-terms-error" className="av-field-error" role="alert">
                            {fieldErrors.terms}
                          </p>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                </>
              )}

              {formError ? (
                <p className="av-alert" role="alert">
                  {formError}
                </p>
              ) : null}
            </div>

            <div className="mt-6 space-y-3">
              {panel === "forgot" && forgotSent ? (
                <Button
                  type="button"
                  variant="marketing"
                  size="pill"
                  className="w-full"
                  onClick={() => switchMode("login")}
                >
                  {tx(copy.authForgotBack)}
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="marketing"
                  size="pill"
                  className="w-full"
                  disabled={pending}
                  aria-busy={pending}
                >
                  {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
                  {tx(
                    panel === "forgot"
                      ? copy.authForgotSubmit
                      : panel === "login"
                        ? copy.authSignIn
                        : copy.authRegister,
                  )}
                </Button>
              )}
              {panel === "forgot" && !forgotSent ? (
                <p className="text-center text-sm text-[var(--ink-soft)]">
                  <button
                    type="button"
                    className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                    onClick={() => switchMode("login")}
                  >
                    {tx(copy.authForgotBack)}
                  </button>
                </p>
              ) : panel !== "forgot" ? (
                <p className="text-center text-sm text-[var(--ink-soft)]">
                  {tx(panel === "login" ? copy.authNeedAccount : copy.authHaveAccount)}{" "}
                  <button
                    type="button"
                    className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                    onClick={() => switchMode(panel === "login" ? "register" : "login")}
                  >
                    {tx(
                      panel === "login" ? copy.authSwitchRegister : copy.authSwitchSignIn,
                    )}
                  </button>
                </p>
              ) : null}
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Field({
  id,
  label,
  hint,
  type = "text",
  value,
  onChange,
  autoComplete,
  error,
}: {
  id: string;
  label: string;
  hint?: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {hint ? <p className="mt-0.5 text-xs text-[var(--ink-soft)]">{hint}</p> : null}
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-1.5",
          error && "border-[var(--alert-border)] focus-visible:ring-[color-mix(in_oklab,#9a4538_20%,transparent)]",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="av-field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function passwordRuleLabel(
  id: PasswordRuleId,
  tx: (value: { en: string; my: string; vi?: string }) => string,
  copy: typeof import("@/lib/i18n").ui,
) {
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

function PasswordField({
  id,
  label,
  ruleChecklist,
  value,
  onChange,
  autoComplete,
  show,
  onToggleShow,
  showLabel,
  hideLabel,
  error,
}: {
  id: string;
  label: string;
  /** Live ✓ / ✕ rules rendered under the input (replaces trust-line slot). */
  ruleChecklist?: {
    active: boolean;
    items: { id: string; ok: boolean; label: string }[];
  };
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  show: boolean;
  onToggleShow: () => void;
  showLabel: string;
  hideLabel: string;
  error?: string;
}) {
  const rulesId = ruleChecklist ? `${id}-rules` : undefined;
  const allOk =
    Boolean(ruleChecklist?.active) &&
    (ruleChecklist?.items.every((item) => item.ok) ?? false);
  const anyFail = Boolean(ruleChecklist?.active) && !allOk;

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-1.5">
        <Input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error) || anyFail}
          aria-describedby={
            [error ? `${id}-error` : null, rulesId].filter(Boolean).join(" ") || undefined
          }
          className={cn(
            "pr-11",
            error && "border-[var(--alert-border)] focus-visible:ring-[color-mix(in_oklab,#9a4538_20%,transparent)]",
            !error && allOk && "border-emerald-500/50",
            !error && anyFail && "border-red-400/60",
          )}
        />
        <button
          type="button"
          className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-[var(--ink-soft)] hover:bg-black/5 hover:text-[var(--ink)]"
          onClick={onToggleShow}
          aria-label={show ? hideLabel : showLabel}
        >
          {show ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </div>
      {ruleChecklist ? (
        <ul id={rulesId} className="mt-2 space-y-1" aria-live="polite">
          {ruleChecklist.items.map((item) => {
            const tone = !ruleChecklist.active
              ? "text-[var(--ink-soft)]"
              : item.ok
                ? "text-emerald-700"
                : "text-red-700";
            return (
              <li key={item.id} className={cn("flex items-center gap-1.5 text-xs font-medium", tone)}>
                {!ruleChecklist.active ? (
                  <span
                    className="inline-block size-3.5 shrink-0 rounded-full border border-current/30"
                    aria-hidden
                  />
                ) : item.ok ? (
                  <Check className="size-3.5 shrink-0" aria-hidden />
                ) : (
                  <X className="size-3.5 shrink-0" aria-hidden />
                )}
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="av-field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
