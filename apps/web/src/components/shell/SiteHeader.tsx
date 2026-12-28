"use client";

import { useTranslations } from "next-intl";
import { Box, Flex, Link as ChakraLink, Text } from "@chakra-ui/react";

import { ColorModeButton } from "@/components/ui/color-mode";
import { LocaleSwitcher } from "@/components/shell/LocaleSwitcher";
import { SessionActions } from "@/components/shell/SessionActions";
import { Link } from "@/i18n/navigation";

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
          <ChakraLink
            asChild
            color="fg"
            textDecoration="none"
            _hover={{ textDecoration: "none" }}
          >
            <Link href="/" aria-label={t("homeAria")}>
              <Flex align="center" gap={1}>
                <Text
                  fontWeight="semibold"
                  fontSize="sm"
                  color="blue.solid"
                  letterSpacing="-0.01em"
                >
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
