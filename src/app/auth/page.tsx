"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthModal } from "@/components/auth-modal";
import { useGuestSession } from "@/lib/auth";

/** Deep-link `/auth` (and `?mode=register`) opens the shared auth modal. */
export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthPageInner />
    </Suspense>
  );
}

function AuthPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useGuestSession();
  const { openAuth } = useAuthModal();

  useEffect(() => {
    if (user) {
      router.replace("/account");
      return;
    }
    const mode = searchParams.get("mode") === "register" ? "register" : "login";
    openAuth(mode);
    router.replace("/");
  }, [user, openAuth, router, searchParams]);

  return null;
}
