import { useTranslations } from "next-intl";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { LuBadgeCheck, LuMapPin, LuTerminal } from "react-icons/lu";

function Stat({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color?: string;
}) {
  return (
    <Box textAlign="center">
      <Text
        fontSize="md"
        fontWeight="semibold"
        color={color ?? "fg"}
        lineHeight="1.2"
      >
        {value}
      </Text>
      <Text fontSize="xs" color="muted">
        {label}
      </Text>
    </Box>
  );
}

function Skill({
  label,
  bg,
  color,
}: {
  label: string;
  bg: string;
  color: string;
}) {
  return (
    <Box
      as="span"
      px={2.5}
      py={1}
      borderRadius="sm"
      bg={bg}
      color={color}
      fontSize="xs"
      fontWeight="medium"
    >
      {label}
    </Box>
  );
}

export function ProfilePreview() {
  const t = useTranslations("landing");

  return (
    <Box
      w="full"
      maxW="56rem"
      mt={{ base: 10, md: 12 }}
      textAlign="left"
      bg="bg.panel"
      color="fg"
      borderRadius="xl"
      boxShadow="2xl"
      overflow="hidden"
      position="relative"
    >
      <Box
        aria-hidden
        position="absolute"
        top={0}
        left={0}
        right={0}
        h="1.5"
        bgGradient="to-r"
        gradientFrom="primary.solid"
        gradientVia="primary.emphasized"
        gradientTo="blue.muted"
      />

      <Box p={{ base: 5, md: 7 }}>
        <Flex
          direction={{ base: "column", lg: "row" }}
          align={{ lg: "center" }}
          justify="space-between"
          gap={5}
        >
          <Flex align="center" gap={4} minW={0}>
            <Flex
              align="center"
              justify="center"
              boxSize="4rem"
              flexShrink={0}
              borderRadius="xl"
              bg="primary.subtle"
              color="primary.fg"
              fontSize="lg"
              fontWeight="semibold"
              position="relative"
            >
              JD
              <Box
                position="absolute"
                bottom="2px"
                right="2px"
                boxSize="0.75rem"
                borderRadius="full"
                bg="green.solid"
                borderWidth="2px"
                borderStyle="solid"
                borderColor="bg.panel"
              />
            </Flex>
            <Box minW={0}>
              <Flex align="center" gap={1}>
                <Heading as="h3" size="md" truncate>
                  John Doe
                </Heading>
                <Box
                  as={LuBadgeCheck}
                  color="primary.solid"
                  boxSize={4}
                  aria-label={t("verified")}
                />
              </Flex>
              <Text fontSize="sm" color="muted" truncate>
                {t("previewRole")}
              </Text>
              <Flex
                align="center"
                gap={3}
                mt={1}
                wrap="wrap"
                fontSize="xs"
                color="muted"
              >
                <Flex align="center" gap={1}>
                  <Box as={LuMapPin} boxSize={3} />
                  {t("previewLocation")}
                </Flex>
                <Flex align="center" gap={1} color="primary.fg">
                  <Box as={LuTerminal} boxSize={3} />
                  github.com/jdoe
                </Flex>
              </Flex>
            </Box>
          </Flex>

          <Flex
            align="center"
            gap={4}
            bg="bg.subtle"
            px={4}
            py={2}
            borderRadius="lg"
            flexShrink={0}
          >
            <Stat value="142" label={t("stats.posts")} />
            <Box h={6} w="1px" bg="border" />
            <Stat value="3.4k" label={t("stats.followers")} />
            <Box h={6} w="1px" bg="border" />
            <Stat value="98%" label={t("stats.helpRate")} color="orange.fg" />
          </Flex>
        </Flex>

        <Flex
          direction={{ base: "column", md: "row" }}
          align={{ md: "center" }}
          justify="space-between"
          gap={4}
          mt={5}
          pt={4}
          borderTopWidth="1px"
          borderColor="border.muted"
        >
          <Flex align="center" gap={2} wrap="wrap">
            <Text fontSize="xs" color="muted" mr={1}>
              {t("coreTech")}
            </Text>
            <Skill label="TypeScript" bg="blue.subtle" color="blue.fg" />
            <Skill label="React" bg="primary.subtle" color="primary.fg" />
            <Skill label="Go" bg="bg.muted" color="fg" />
            <Skill label="Rust" bg="orange.subtle" color="orange.fg" />
            <Skill label="PostgreSQL" bg="bg.muted" color="fg" />
          </Flex>
          <Flex align="center" gap={2} color="muted">
            <Text fontSize="xs" fontWeight="medium">
              {t("activity")}
            </Text>
            <Box color="primary.solid" aria-hidden>
              <svg viewBox="0 0 128 24" width="128" height="24" fill="none">
                <polyline
                  points="0,18 16,12 32,20 48,8 64,14 80,4 96,11 112,3 128,10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="128" cy="10" r="3" fill="currentColor" />
              </svg>
            </Box>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}
