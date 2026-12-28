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
