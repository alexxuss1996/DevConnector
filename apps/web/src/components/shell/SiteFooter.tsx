"use client";

import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Box, Flex, Link as ChakraLink, Text } from "@chakra-ui/react";

import { Link } from "@/i18n/navigation";
import { loginHref } from "@/lib/auth-redirect";

export function SiteFooter() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  return (
    <Box as="footer" borderTopWidth="1px" borderColor="border" bg="bg.panel">
      <Box maxW="1080px" mx="auto" px={{ base: 4, md: 6 }} py={5}>
        <Flex justify="space-between" align="center" wrap="wrap" gap={3}>
          <Text fontSize="sm" color="muted">
            {t("tagline")}
          </Text>
          <Flex gap={5} fontSize="sm">
            <FooterLink href="/developers">{nav("developers")}</FooterLink>
            <FooterLink href={loginHref("/")}>{nav("signIn")}</FooterLink>
            <FooterLink href="/register">{nav("signUp")}</FooterLink>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const LinkComponent = href.startsWith("#") ? NextLink : Link;
  return (
    <ChakraLink asChild color="fg" textDecoration="none" _hover={{ color: "blue.solid" }}>
      <LinkComponent href={href}>{children}</LinkComponent>
    </ChakraLink>
  );
}