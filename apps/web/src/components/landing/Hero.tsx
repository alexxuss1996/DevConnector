import { useTranslations } from "next-intl";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";

import { HERO_BG, HERO_FG } from "./constants";
import { LandingActions, type LandingActionsProps } from "./LandingActions";
import { ProfilePreview } from "./ProfilePreview";

export function Hero(props: LandingActionsProps) {
  const t = useTranslations("landing");

  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      bg={HERO_BG}
      color={HERO_FG}
      // Cancel PageShell's top and side padding so the band meets the header
      // and the viewport edges.
      mt={{ base: -8, md: -10 }}
      mx={{ base: -4, md: -6 }}
      px={{ base: 4, md: 6 }}
      pt={{ base: 16, md: 24 }}
      pb={{ base: 16, md: 20 }}
    >
      <Box
        aria-hidden
        position="absolute"
        inset={0}
        opacity={0.18}
        pointerEvents="none"
        backgroundImage="linear-gradient(to right, rgba(170,199,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(170,199,255,0.4) 1px, transparent 1px)"
        backgroundSize="48px 48px"
      />
      <Box
        aria-hidden
        position="absolute"
        top="-8rem"
        left="-8rem"
        boxSize="24rem"
        borderRadius="full"
        bg="rgba(0, 92, 184, 0.35)"
        filter="blur(80px)"
        pointerEvents="none"
      />
      <Box
        aria-hidden
        position="absolute"
        top="33%"
        right="-6rem"
        boxSize="32rem"
        borderRadius="full"
        bg="rgba(18, 117, 226, 0.28)"
        filter="blur(110px)"
        pointerEvents="none"
      />

      <Flex
        position="relative"
        direction="column"
        align="center"
        textAlign="center"
        maxW="72rem"
        mx="auto"
      >
        <Heading
          as="h1"
          fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
          lineHeight="1.12"
          letterSpacing="-0.025em"
          fontWeight="semibold"
          maxW="56rem"
        >
          {t("heroTitle")}
        </Heading>
        <Text
          mt={4}
          mb={8}
          fontSize={{ base: "md", md: "lg" }}
          color="rgba(238, 240, 250, 0.8)"
          maxW="42rem"
        >
          {t("heroSubtitle")}
        </Text>

        <LandingActions {...props} />

        <ProfilePreview />
      </Flex>
    </Box>
  );
}
