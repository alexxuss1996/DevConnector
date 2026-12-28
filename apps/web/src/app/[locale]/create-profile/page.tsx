"use client";

import { Suspense } from "react";

import { CreateProfileForm } from "@/components/profile/CreateProfileForm";
import { Skeleton } from "@/components/ui/skeleton";

export default function CreateProfilePage() {
  // useSearchParams needs a Suspense boundary or the production build fails.
  return (
    <Suspense fallback={<Skeleton height="32px" />}>
      <CreateProfileForm />
    </Suspense>
  );
}
