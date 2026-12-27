import { useTranslations } from "next-intl";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";

import { PageShell } from "@/components/shell/PageShell";

export interface AuthScreenProps {
  /** Small pill above the headline, e.g. "Secure access". */
  badge?: string;
  title: string;
  subtitle: string;
  maxW?: string;
  children: React.ReactNode;
}

/**
 * Shared frame for the sign-in and sign-up routes, ported from the Stitch
 * "Sign In" / "Sign Up" screens: a centred card on the app background with a
 * pill badge, headline and subtitle above it. Both routes get the same
 * header/footer chrome as every other page through `PageShell`.
 */
export function AuthScreen({
  badge,
  title,
  subtitle,
  maxW = "480px",
  children,
}: AuthScreenProps) {
  return (
    <PageShell maxW={maxW}>
      <Flex direction="column" align="center" textAlign="center" gap={2} mb={6}>
        {badge && (
          <Box
            px={3}
            py={0.5}
            borderRadius="full"
            bg="bg.muted"
            color="muted"
            textStyle="label-sm"
          >
            {badge}
          </Box>
        )}
        <Heading as="h1" textStyle="headline-lg" color="primary.fg">
          {title}
        </Heading>
        <Text textStyle="body-lg" color="muted">
          {subtitle}
        </Text>
      </Flex>

      <Box
        bg="bg.panel"
        borderWidth="1px"
        borderColor="border.muted"
        borderRadius="xl"
        boxShadow="sm"
        p={{ base: 5, md: 8 }}
        display="flex"
        flexDirection="column"
        gap={5}
      >
        {children}
      </Box>
    </PageShell>
  );
}

/** Hairline rule with an uppercase label, between the social and email forms. */
export function AuthDivider({ label }: { label: string }) {
  return (
    <Flex align="center" gap={3}>
      <Box flex="1" h="1px" bg="border.muted" />
      <Text
        textStyle="label-sm"
        textTransform="uppercase"
        letterSpacing="wider"
        color="muted"
        whiteSpace="nowrap"
      >
        {label}
      </Text>
      <Box flex="1" h="1px" bg="border.muted" />
    </Flex>
  );
}

/** Micro-trust line shared by the Stitch auth screens. */
export function AuthTrustLine() {
  const t = useTranslations("auth");
  return (
    <Flex justify="center" gap={3} textStyle="label-sm" color="muted">
      <Text as="span">{t("trust.encrypted")}</Text>
      <Text as="span" aria-hidden>
        •
      </Text>
      <Text as="span">{t("trust.secure")}</Text>
    </Flex>
  );
}
