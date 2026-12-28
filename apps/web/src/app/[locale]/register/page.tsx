"use client";

import { Suspense } from "react";

import { RegisterForm } from "@/components/auth";

export default function RegisterPage() {
  // useSearchParams needs a Suspense boundary or the production build fails.
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}
