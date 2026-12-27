"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Box, Flex, Link as ChakraLink, Skeleton, Text } from "@chakra-ui/react";

import { Button } from "@/components/ui/button";
import { ColorModeButton } from "@/components/ui/color-mode";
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
  return (
    <Box as="header">
      <Box maxW="1080px" mx="auto" px={{ base: 4, md: 6 }}>
        <Flex minH={14} align="center" justify="space-between" gap={4}>
          <ChakraLink asChild color="fg" textDecoration="none" _hover={{ textDecoration: "none" }}>
            <NextLink href="/" aria-label="DevConnector home">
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
            </NextLink>
          </ChakraLink>

          <Flex align="center" gap={{ base: 2, md: 4, lg: 6 }}>
            {actions ?? <SessionActions />}
            {/* Own chrome rather than part of `actions`, so the switch appears
                identically whether or not there is a session. */}
            <ColorModeButton size="sm" />
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}

function SessionActions() {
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
          <NextLink href="#">Developers</NextLink>
        </ChakraLink>
        <Button
          size="sm"
          colorPalette={onRegister ? undefined : "blue"}
          variant={onRegister ? "outline" : "solid"}
          asChild
        >
          <NextLink href={loginHref("/")}>Sign in</NextLink>
        </Button>
        <Button
          size="sm"
          colorPalette={onRegister ? "blue" : undefined}
          variant={onRegister ? "solid" : "outline"}
          asChild
        >
          <NextLink href="/register">Sign up</NextLink>
        </Button>
      </>
    );
  }

  return (
    <>
      <Text fontSize="sm" color="muted" truncate>
        {data?.profile.userId.name ?? "Signed in"}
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
        Sign out
      </Button>
    </>
  );
}