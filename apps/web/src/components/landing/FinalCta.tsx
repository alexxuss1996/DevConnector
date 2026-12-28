import { useTranslations } from "next-intl";
import { Box, Heading, Text } from "@chakra-ui/react";

import { LandingActions, type LandingActionsProps } from "./LandingActions";

export function FinalCta(props: LandingActionsProps) {
  const t = useTranslations("landing");

  return (
    <Box
      as="section"
      py={{ base: 16, md: 20 }}
      borderTopWidth="1px"
      borderColor="border.muted"
      textAlign="center"
    >
      <Heading as="h2" textStyle="headline-lg" mb={3}>
        {t("final.title")}
      </Heading>
      <Text fontSize="sm" color="muted" maxW="36rem" mx="auto" mb={8}>
        {t("final.description")}
      </Text>
      <LandingActions {...props} onDark={false} />
    </Box>
  );
}
