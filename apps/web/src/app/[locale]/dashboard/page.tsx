"use client";

import { useTranslations } from "next-intl";
import { Heading, Stack, Text } from "@chakra-ui/react";

import { PageShell } from "@/components/shell/PageShell";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/lib/api/client";
import { Link } from "@/i18n/navigation";
import { loginHref } from "@/lib/auth-redirect";
import { useMyProfile } from "@/lib/queries";

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const common = useTranslations("common");
  const { data, error, isLoading } = useMyProfile({ retry: false });

  // `/profiles/me` 401s when signed out and 404s when signed in without a
  // profile yet; both are a valid session answer for this page.
  const signedIn =
    !!data || (error instanceof ApiError && error.status === 404);
  const signedOut = !isLoading && !signedIn;

  if (isLoading) {
    return (
      <PageShell>
        <Skeleton height="40px" maxW="20rem" />
      </PageShell>
    );
  }

  if (signedOut) {
    return (
      <PageShell>
        <Stack gap={4} maxW="34rem">
          <Heading as="h1" size="xl">
            {t("accessDenied")}
          </Heading>
          <Text color="muted">{t("signInToView")}</Text>
          <Button colorPalette="blue" alignSelf="flex-start" asChild>
            <Link href={loginHref("/dashboard")}>{t("signIn")}</Link>
          </Button>
        </Stack>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <Stack gap={4} maxW="34rem">
        <Heading as="h1" size="xl">
          {t("title")}
        </Heading>
        <Text color="muted">
          {data
            ? t("signedInAs", {
                name: data.profile.userId.name ?? t("developerFallback"),
              })
            : t("noProfile")}
        </Text>
        <Button variant="outline" alignSelf="flex-start" asChild>
          <Link href="/">{common("backHome")}</Link>
        </Button>
      </Stack>
    </PageShell>
  );
}
