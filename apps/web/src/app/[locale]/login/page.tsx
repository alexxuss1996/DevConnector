"use client";

import { Suspense } from "react";

import { LoginForm } from "@/components/auth";

export default function LoginPage() {
  // useSearchParams needs a Suspense boundary or the production build fails.
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
