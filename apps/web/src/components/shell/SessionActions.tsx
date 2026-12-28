"use client";

import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Link as ChakraLink, Skeleton, Text } from "@chakra-ui/react";

import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { loginHref } from "@/lib/auth-redirect";
import { useLogoutMutation, useMyProfile } from "@/lib/queries";

export function SessionActions() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { data, error, isLoading } = useMyProfile({ retry: false });
  const logout = useLogoutMutation();

  // Same probe the pages use: 401 means signed out, 404 means signed in but
  // no profile yet.
  const signedIn =
    !!data || (error instanceof ApiError && error.status === 404);

  if (isLoading) return <Skeleton height="32px" width="80px" />;

  if (!signedIn) {
    const onRegister = pathname === "/register";
    return (
      <>
        <ChakraLink
          asChild
          color="muted"
          fontSize="sm"
          fontWeight="medium"
          textDecoration="none"
          _hover={{ color: "fg", textDecoration: "none" }}
        >
          <NextLink href="#">{t("developers")}</NextLink>
        </ChakraLink>
        <Button
          size="sm"
          colorPalette={onRegister ? undefined : "blue"}
          variant={onRegister ? "outline" : "solid"}
          asChild
        >
          <Link href={loginHref("/")}>{t("signIn")}</Link>
        </Button>
        <Button
          size="sm"
          colorPalette={onRegister ? "blue" : undefined}
          variant={onRegister ? "solid" : "outline"}
          asChild
        >
          <Link href="/register">{t("signUp")}</Link>
        </Button>
      </>
    );
  }

  return (
    <>
      <Text fontSize="sm" color="muted" truncate>
        {data?.profile.userId.name ?? t("signedIn")}
      </Text>
      <Button
        size="sm"
        variant="outline"
        loading={logout.isPending}
        onClick={() =>
          logout.mutate(undefined, {
            onSettled: () => window.location.assign("/"),
          })
        }
      >
        {t("signOut")}
      </Button>
    </>
  );
}
