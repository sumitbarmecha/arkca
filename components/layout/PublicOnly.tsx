"use client";

import { usePathname } from "next/navigation";

/** Hides public-site chrome and tracking on the private /admin area. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname()?.startsWith("/admin") ? null : <>{children}</>;
}
