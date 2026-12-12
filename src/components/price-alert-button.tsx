"use client";

import { useState, useTransition } from "react";
import { Bell } from "lucide-react";
import { useAuthModal } from "@/components/auth-modal";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { createPriceAlert } from "@/lib/api";
import { useGuestSession } from "@/lib/auth";

export function PriceAlertButton({
  kind,
  slug,
}: {
  kind: "homestay" | "tour" | "package";
  slug: string;
}) {
  const { copy, tx } = useLocale();
  const { user } = useGuestSession();
  const { openAuth } = useAuthModal();
  const [watching, setWatching] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="outline"
      size="pill"
      disabled={pending || watching}
      onClick={() => {
        if (!user) {
          openAuth("login");
          return;
        }
        startTransition(async () => {
          try {
            await createPriceAlert({ kind, slug, email: user.email });
            setWatching(true);
          } catch {
            /* ignore duplicate failures */
            setWatching(true);
          }
        });
      }}
    >
      <Bell className="size-3.5" aria-hidden />
      {watching
        ? tx(copy.priceAlertWatching)
        : user
          ? tx(copy.priceAlertWatch)
          : tx(copy.priceAlertNeedSignIn)}
    </Button>
  );
}
