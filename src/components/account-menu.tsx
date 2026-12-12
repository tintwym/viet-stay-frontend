"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { LogOut, UserRound } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { useGuestSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

type Props = {
  solid: boolean;
  active: boolean;
  compact?: boolean;
};

export function AccountMenu({ solid, active, compact = false }: Props) {
  const { copy, tx } = useLocale();
  const { logout } = useGuestSession();
  const router = useRouter();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target as Node | null;
      if (rootRef.current && target && !rootRef.current.contains(target)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function confirmSignOut() {
    setSigningOut(true);
    try {
      await logout();
      setConfirmOpen(false);
      setOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const triggerClass = cn(
    "flex items-center justify-center rounded-full transition-colors",
    compact ? "size-8" : "size-9",
    solid
      ? active || open
        ? "bg-[var(--jade)]/15 text-[var(--jade-deep)]"
        : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
      : active || open
        ? "bg-white/20 text-white"
        : "text-white/85 hover:bg-white/10 hover:text-white",
  );

  return (
    <>
      <div ref={rootRef} className="relative">
        <button
          type="button"
          className={triggerClass}
          aria-label={tx(copy.accountMenuLabel)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          onClick={() => setOpen((value) => !value)}
        >
          <UserRound className={compact ? "size-4" : "size-[1.05rem]"} aria-hidden />
        </button>

        {open ? (
          <div
            id={menuId}
            role="menu"
            className="absolute top-[calc(100%+0.45rem)] right-0 z-50 min-w-[11.5rem] overflow-hidden rounded-2xl border border-[var(--ink-soft)]/12 bg-white py-1.5 shadow-[0_18px_40px_-24px_rgba(18,63,54,0.55)]"
          >
            <Link
              href="/account"
              role="menuitem"
              className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--mist)]"
              onClick={() => setOpen(false)}
            >
              <UserRound className="size-4 text-[var(--jade-deep)]" aria-hidden />
              {tx(copy.accountMyProfile)}
            </Link>
            <button
              type="button"
              role="menuitem"
              className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--mist)]"
              onClick={() => {
                setOpen(false);
                setConfirmOpen(true);
              }}
            >
              <LogOut className="size-4 text-[var(--jade-deep)]" aria-hidden />
              {tx(copy.accountSignOut)}
            </button>
          </div>
        ) : null}
      </div>

      <Dialog.Root open={confirmOpen} onOpenChange={setConfirmOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-[60] bg-[var(--jade-deep)]/45 backdrop-blur-[2px] transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup
            className={cn(
              "fixed top-1/2 left-1/2 z-[61] w-[min(100%-1.5rem,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-[1.5rem] border border-[var(--ink-soft)]/10 bg-white p-6 shadow-[0_28px_80px_-36px_rgba(18,63,54,0.55)] outline-none",
              "transition-all duration-200 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0",
            )}
            style={{ margin: 0 }}
          >
            <Dialog.Title className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl text-[var(--jade-deep)]">
              {tx(copy.accountSignOutConfirmTitle)}
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-[var(--ink-soft)]">
              {tx(copy.accountSignOutConfirmBody)}
            </Dialog.Description>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="pill"
                onClick={() => setConfirmOpen(false)}
                disabled={signingOut}
              >
                {tx(copy.accountSignOutCancel)}
              </Button>
              <Button
                type="button"
                variant="marketing"
                size="pill"
                disabled={signingOut}
                aria-busy={signingOut}
                onClick={() => void confirmSignOut()}
              >
                {tx(copy.accountSignOutConfirmCta)}
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
