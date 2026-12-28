import { useTranslations } from "next-intl";
import { Box, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { LuArrowRight } from "react-icons/lu";

import { LANDING_PILLARS } from "./constants";

export function Pillars() {
  const t = useTranslations("landing");

  return (
    <Box as="section" id="features" py={{ base: 14, md: 20 }} scrollMarginTop={20}>
      <Flex
        direction={{ base: "column", md: "row" }}
        align={{ md: "end" }}
        justify="space-between"
        gap={4}
        mb={10}
      >
        <Box>
          <Text
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="0.08em"
            color="primary.fg"
            fontWeight="semibold"
          >
            {t("pillars.eyebrow")}
          </Text>
          <Heading as="h2" textStyle="headline-lg" mt={1}>
            {t("pillars.title")}
          </Heading>
        </Box>
        <Text fontSize="sm" color="muted" maxW="28rem">
          {t("pillars.description")}
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
        {LANDING_PILLARS.map((pillar) => (
          <Flex
            key={pillar.key}
            direction="column"
            justify="space-between"
            p={{ base: 6, md: 8 }}
            borderRadius="xl"
            bg="bg.subtle"
            borderWidth="1px"
            borderColor="border.muted"
          >
            <Box>
              <Flex
                align="center"
                justify="center"
                boxSize={12}
                borderRadius="lg"
                bg={`${pillar.tint}.subtle`}
                color={`${pillar.tint}.fg`}
                mb={5}
              >
                <Box as={pillar.icon} boxSize={6} />
              </Flex>
              <Heading as="h3" textStyle="headline-sm" mb={2}>
                {t(`pillars.${pillar.key}.title`)}
              </Heading>
              <Text fontSize="sm" color="muted">
                {t(`pillars.${pillar.key}.body`)}
              </Text>
            </Box>
            <Flex
              align="center"
              gap={1}
              mt={5}
              pt={4}
              color={`${pillar.tint}.fg`}
              fontSize="sm"
              fontWeight="medium"
            >
              {t(`pillars.${pillar.key}.link`)}
              <Box as={LuArrowRight} boxSize={4} />
            </Flex>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  );
}
