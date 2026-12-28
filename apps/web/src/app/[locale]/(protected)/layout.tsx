"use client";

import { Suspense } from "react";

import { ProtectedGuard } from "@/components/shell/ProtectedGuard";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  // useSearchParams needs a Suspense boundary or production build fails
  // (see use-search-params docs: missing-suspense-with-csr-bailout).
  return (
    <Suspense fallback={<Skeleton height="32px" />}>
      <ProtectedGuard>{children}</ProtectedGuard>
    </Suspense>
  );
}
