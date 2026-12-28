"use client";

import { Suspense, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Flex, Input, Link as ChakraLink, Text } from "@chakra-ui/react";

import { Link, useRouter } from "@/i18n/navigation";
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
import { useApiErrorMessage } from "@/i18n/api-errors";
import { localizedNextPath, safeNextPath } from "@/lib/auth-redirect";
import type { Locale } from "@/i18n/routing";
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

const STRENGTH_KEYS = ["", "weak", "fair", "good", "strong"] as const;

function RegisterForm() {
  const t = useTranslations("auth");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));
  const register = useRegisterMutation();
  const apiError = useApiErrorMessage();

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
      setError(apiError(err, "auth.registerFailed"));
    }
  }

  return (
    <AuthScreen
      badge={t("badgeSecureAccess")}
      title={t("signUpTitle")}
      subtitle={t("signUpSubtitle")}
      maxW="540px"
    >
      <GoogleAuthButton
        label={t("googleSignUp")}
        next={localizedNextPath(next, locale)}
      />
      <AuthDivider label={t("registerDivider")} />

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 16 }}>
        <Field label={t("name")} required>
          <Input
            name="name"
            placeholder={t("namePlaceholder")}
            required
            minLength={3}
            maxLength={30}
            autoComplete="name"
          />
        </Field>

        <Field
          label={t("emailAddress")}
          required
          helperText={t("registerEmailHelper")}
        >
          <InputGroup startElement={<LuMail />}>
            <Input
              name="email"
              type="email"
              placeholder={t("emailPlaceholderSignUp")}
              required
              autoComplete="email"
            />
          </InputGroup>
        </Field>

        <Field
          label={t("password")}
          required
          helperText={
            password
              ? t("strengthLabel", {
                  strength: t(`strength.${STRENGTH_KEYS[strength]}`),
                })
              : t("passwordHelper", { count: MIN_PASSWORD })
          }
        >
          <PasswordInput
            name="password"
            required
            minLength={MIN_PASSWORD}
            autoComplete="new-password"
            placeholder={t("newPasswordPlaceholder")}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <StrengthMeter value={strength} />
        </Field>

        <Field
          label={t("confirmPassword")}
          required
          invalid={mismatch}
          errorText={mismatch ? t("passwordsDoNotMatch") : undefined}
        >
          <PasswordInput
            name="password2"
            required
            minLength={MIN_PASSWORD}
            autoComplete="new-password"
            placeholder={t("confirmPlaceholder")}
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
          />
        </Field>

        <Checkbox required name="terms">
          {t("terms")}
        </Checkbox>

        {error && (
          <Alert status="error" title={t("registerFailed")}>
            {error}
          </Alert>
        )}

        <Button
          type="submit"
          colorPalette="blue"
          loading={register.isPending}
          disabled={mismatch}
        >
          {t("register")} <LuArrowRight />
        </Button>
      </form>

      <Text textAlign="center" fontSize="sm" color="muted">
        {t("hasAccount")}{" "}
        <ChakraLink asChild color="primary.fg" fontWeight="semibold">
          <Link href="/login">{t("registerSignInLink")}</Link>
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
