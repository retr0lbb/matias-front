"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthHydrated } from "@/components/auth-guard";
import { useAuthStore } from "@/stores/auth-store";

/**
 * Sends signed-in users from a public page straight to the app. Renders
 * nothing, so the page's server HTML stays the same for every visitor.
 */
export function SignedInRedirect({ to = "/ai" }: { to?: string }) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (hydrated && user) router.replace(to);
  }, [hydrated, user, router, to]);

  return null;
}
