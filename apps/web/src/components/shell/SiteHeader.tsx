"use client";

import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Box, Flex, Link as ChakraLink, Skeleton, Text } from "@chakra-ui/react";

import { Button } from "@/components/ui/button";
import { ColorModeButton } from "@/components/ui/color-mode";
import { LocaleSwitcher } from "@/components/shell/LocaleSwitcher";
import { Link, usePathname } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { loginHref } from "@/lib/auth-redirect";
import { useLogoutMutation, useMyProfile } from "@/lib/queries";

export interface SiteHeaderProps {
  /** Replaces the session-aware actions (e.g. a route with its own chrome). */
  actions?: React.ReactNode;
}

/**
 * The header every route renders. One row, 56px, so it never eats the viewport;
 * the route tabs for signed-in pages live in the StatusBar directly beneath it
 * rather than crowding this row and forcing a second line on mobile.
 */
export function SiteHeader({ actions }: SiteHeaderProps) {
  const t = useTranslations("nav");
  return (
    <Box as="header">
      <Box maxW="1080px" mx="auto" px={{ base: 4, md: 6 }}>
        <Flex minH={14} align="center" justify="space-between" gap={4}>
          <ChakraLink asChild color="fg" textDecoration="none" _hover={{ textDecoration: "none" }}>
            <Link href="/" aria-label={t("homeAria")}>
              <Flex align="center" gap={1}>
                <Text fontWeight="semibold" fontSize="sm" color="blue.solid" letterSpacing="-0.01em">
                  {"</>"}
                </Text>
                <Text
                  fontWeight="semibold"
                  fontSize="sm"
                  letterSpacing="-0.01em"
                  display={{ base: "none", sm: "inline" }}
                >
                  DevConnector
                </Text>
              </Flex>
            </Link>
          </ChakraLink>

          <Flex align="center" gap={{ base: 2, md: 4, lg: 6 }}>
            {actions ?? <SessionActions />}
            {/* Own chrome rather than part of `actions`, so the switches appear
                identically whether or not there is a session. */}
            <LocaleSwitcher />
            <ColorModeButton size="sm" />
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}

function SessionActions() {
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