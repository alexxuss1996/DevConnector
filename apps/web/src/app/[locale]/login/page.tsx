"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Link, useRouter } from "@/i18n/navigation";
import { Link as ChakraLink, Text, Input } from "@chakra-ui/react";
import { LuArrowRight, LuMail } from "react-icons/lu";

import {
  AuthDivider,
  AuthScreen,
  AuthTrustLine,
} from "@/components/auth/AuthScreen";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";
import { PasswordInput } from "@/components/ui/password-input";
import { ApiError } from "@/lib/api/client";
import { safeNextPath } from "@/lib/auth-redirect";
import { useLoginMutation } from "@/lib/queries";

function LoginForm() {
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));
  const login = useLoginMutation();
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    try {
      await login.mutateAsync({
        email: String(form.get("email") ?? ""),
        password: String(form.get("password") ?? ""),
      });
      router.replace(next);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Sign in failed");
    }
  }

  return (
    <AuthScreen
      badge="Secure access"
      title="Sign in"
      subtitle="Sign into your account"
    >
      <GoogleAuthButton label="Sign in with Google" />
      <AuthDivider label="or sign in with email" />

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 16 }}>
        <Field label="Email address" required>
          <InputGroup startElement={<LuMail />}>
            <Input
              name="email"
              type="email"
              placeholder="name@company.com"
              required
              autoComplete="email"
            />
          </InputGroup>
        </Field>

        <Field label="Password" required>
          <PasswordInput
            name="password"
            required
            minLength={8}
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </Field>

        {error && (
          <Alert status="error" title="Invalid credentials">
            {error}
          </Alert>
        )}

        <Button type="submit" colorPalette="blue" loading={login.isPending}>
          Sign in <LuArrowRight />
        </Button>
      </form>

      <Text textAlign="center" fontSize="sm" color="muted">
        Don&apos;t have an account?{" "}
        <ChakraLink asChild color="primary.fg" fontWeight="semibold">
          <Link href="/register">Sign up</Link>
        </ChakraLink>
      </Text>

      <AuthTrustLine />
    </AuthScreen>
  );
}

export default function LoginPage() {
  // useSearchParams needs a Suspense boundary or the production build fails.
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
