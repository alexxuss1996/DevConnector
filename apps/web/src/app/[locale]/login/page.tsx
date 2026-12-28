"use client";

import { Suspense, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link as ChakraLink, Text, Input } from "@chakra-ui/react";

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
import { Field } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";
import { PasswordInput } from "@/components/ui/password-input";
import { useApiErrorMessage } from "@/i18n/api-errors";
import { localizedNextPath, safeNextPath } from "@/lib/auth-redirect";
import type { Locale } from "@/i18n/routing";
import { useLoginMutation } from "@/lib/queries";

function LoginForm() {
  const t = useTranslations("auth");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));
  const login = useLoginMutation();
  const apiError = useApiErrorMessage();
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
      setError(apiError(err, "auth.signInFailed"));
    }
  }

  return (
    <AuthScreen
      badge={t("badgeSecureAccess")}
      title={t("signInTitle")}
      subtitle={t("signInSubtitle")}
    >
      <GoogleAuthButton
        label={t("googleSignIn")}
        next={localizedNextPath(next, locale)}
      />
      <AuthDivider label={t("emailDivider")} />

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 16 }}>
        <Field label={t("emailAddress")} required>
          <InputGroup startElement={<LuMail />}>
            <Input
              name="email"
              type="email"
              placeholder={t("emailPlaceholder")}
              required
              autoComplete="email"
            />
          </InputGroup>
        </Field>

        <Field label={t("password")} required>
          <PasswordInput
            name="password"
            required
            minLength={8}
            autoComplete="current-password"
            placeholder={t("passwordPlaceholder")}
          />
        </Field>

        {error && (
          <Alert status="error" title={t("invalidCredentials")}>
            {error}
          </Alert>
        )}

        <Button type="submit" colorPalette="blue" loading={login.isPending}>
          {t("signInButton")} <LuArrowRight />
        </Button>
      </form>

      <Text textAlign="center" fontSize="sm" color="muted">
        {t("noAccount")}{" "}
        <ChakraLink asChild color="primary.fg" fontWeight="semibold">
          <Link href="/register">{t("signUpLink")}</Link>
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
