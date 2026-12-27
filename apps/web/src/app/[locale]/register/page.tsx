"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Link, useRouter } from "@/i18n/navigation";
import { Flex, Input, Link as ChakraLink, Text } from "@chakra-ui/react";
import { LuArrowRight, LuMail } from "react-icons/lu";

import {
  AuthDivider,
  AuthScreen,
  AuthTrustLine,
} from "@/components/auth/AuthScreen";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";
import { PasswordInput } from "@/components/ui/password-input";
import { ApiError } from "@/lib/api/client";
import { safeNextPath } from "@/lib/auth-redirect";
import { useRegisterMutation } from "@/lib/queries";

// Mirrors the API's RegisterUserSchema (password min 8, name 3-30).
const MIN_PASSWORD = 8;

/** 0-4 strength score: length, case, digit, symbol. Drives the meter only. */
function passwordStrength(value: string): number {
  let score = 0;
  if (value.length >= MIN_PASSWORD) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score;
}

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"] as const;

function RegisterForm() {
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));
  const register = useRegisterMutation();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);

  const strength = passwordStrength(password);
  // Only complain once there is something to compare against.
  const mismatch = confirm.length > 0 && confirm !== password;

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (mismatch) return;

    const form = new FormData(event.currentTarget);
    try {
      await register.mutateAsync({
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        password: String(form.get("password") ?? ""),
      });
      // Fresh accounts have no profile yet; onboarding is the next stop and
      // it forwards to `next` once the profile exists.
      router.replace(`/create-profile?next=${encodeURIComponent(next)}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Registration failed");
    }
  }

  return (
    <AuthScreen
      badge="Secure access"
      title="Sign up"
      subtitle="Create your account"
      maxW="540px"
    >
      <GoogleAuthButton label="Continue with Google" />
      <AuthDivider label="or register with email" />

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 16 }}>
        <Field label="Name" required>
          <Input
            name="name"
            placeholder="Alex Chen"
            required
            minLength={3}
            maxLength={30}
            autoComplete="name"
          />
        </Field>

        <Field
          label="Email address"
          required
          helperText="This site uses Gravatar, so a Gravatar email gets you a profile image."
        >
          <InputGroup startElement={<LuMail />}>
            <Input
              name="email"
              type="email"
              placeholder="alex@example.com"
              required
              autoComplete="email"
            />
          </InputGroup>
        </Field>

        <Field
          label="Password"
          required
          helperText={password ? `${STRENGTH_LABELS[strength]} password` : `Minimum ${MIN_PASSWORD} characters`}
        >
          <PasswordInput
            name="password"
            required
            minLength={MIN_PASSWORD}
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <StrengthMeter value={strength} />
        </Field>

        <Field
          label="Confirm password"
          required
          invalid={mismatch}
          errorText={mismatch ? "Passwords do not match." : undefined}
        >
          <PasswordInput
            name="password2"
            required
            minLength={MIN_PASSWORD}
            autoComplete="new-password"
            placeholder="Confirm your password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
          />
        </Field>

        <Checkbox required name="terms">
          I agree to the Terms of Service and Privacy Policy
        </Checkbox>

        {error && (
          <Alert status="error" title="Registration failed">
            {error}
          </Alert>
        )}

        <Button
          type="submit"
          colorPalette="blue"
          loading={register.isPending}
          disabled={mismatch}
        >
          Register <LuArrowRight />
        </Button>
      </form>

      <Text textAlign="center" fontSize="sm" color="muted">
        Already have an account?{" "}
        <ChakraLink asChild color="primary.fg" fontWeight="semibold">
          <Link href="/login">Sign in</Link>
        </ChakraLink>
      </Text>

      <AuthTrustLine />
    </AuthScreen>
  );
}

/** Four segment bars, filled up to the strength score. */
function StrengthMeter({ value }: { value: number }) {
  const palette = value <= 1 ? "red.subtle" : value === 2 ? "orange.subtle" : "primary.subtle";
  return (
    <Flex gap={1.5} aria-hidden>
      {[1, 2, 3, 4].map((step) => (
        <Flex
          key={step}
          flex="1"
          h={1}
          borderRadius="full"
          bg={step <= value ? palette : "bg.emphasized"}
          transition="background 300ms"
        />
      ))}
    </Flex>
  );
}

export default function RegisterPage() {
  // useSearchParams needs a Suspense boundary or the production build fails.
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}
