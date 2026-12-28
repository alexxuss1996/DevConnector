import { useTranslations } from "next-intl";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { LuCheck, LuMessageSquare, LuThumbsUp } from "react-icons/lu";

import { COMMUNITY_CHECK_KEYS, COMMUNITY_DISCUSSIONS } from "./constants";

export function CommunityPreview() {
  const t = useTranslations("landing");

  return (
    <Box
      as="section"
      py={{ base: 14, md: 20 }}
      borderTopWidth="1px"
      borderColor="border.muted"
    >
      <Box bg="bg.muted" borderRadius="2xl" p={{ base: 6, md: 10 }}>
        <Flex
          direction={{ base: "column", lg: "row" }}
          align="center"
          gap={{ base: 8, lg: 12 }}
        >
          <Box flex="1">
            <Text
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.08em"
              color="primary.fg"
              fontWeight="semibold"
            >
              {t("community.eyebrow")}
            </Text>
            <Heading as="h2" textStyle="headline-lg" mt={1} mb={3}>
              {t("community.title")}
            </Heading>
            <Text fontSize="sm" color="muted" mb={6}>
              {t("community.description")}
            </Text>
            <Flex direction="column" gap={3}>
              {COMMUNITY_CHECK_KEYS.map((checkKey) => {
                const check = t(`community.${checkKey}`);
                return (
                  <Flex
                    key={checkKey}
                    align="center"
                    gap={2}
                    fontSize="sm"
                    color="muted"
                  >
                    <Flex
                      align="center"
                      justify="center"
                      boxSize={5}
                      flexShrink={0}
                      borderRadius="full"
                      bg="primary.subtle"
                      color="primary.fg"
                    >
                      <Box as={LuCheck} boxSize={3} />
                    </Flex>
                    {check}
                  </Flex>
                );
              })}
            </Flex>
          </Box>

          <Flex direction="column" gap={4} flex="1" w="full">
            {COMMUNITY_DISCUSSIONS.map((discussion) => (
              <Box
                key={discussion.discussionKey}
                bg="bg.panel"
                borderWidth="1px"
                borderColor="border.muted"
                borderRadius="lg"
                p={5}
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={2}
                  mb={3}
                  wrap="wrap"
                >
                  <Flex align="center" gap={2} minW={0}>
                    <Flex
                      align="center"
                      justify="center"
                      boxSize={8}
                      flexShrink={0}
                      borderRadius="full"
                      bg="primary.subtle"
                      color="primary.fg"
                      fontSize="xs"
                      fontWeight="semibold"
                    >
                      {discussion.initials}
                    </Flex>
                    <Text fontSize="sm" fontWeight="medium" truncate>
                      {discussion.name}
                    </Text>
                    <Text fontSize="xs" color="muted" flexShrink={0}>
                      · {t(`community.${discussion.discussionKey}.time`)}
                    </Text>
                  </Flex>
                  <Box
                    as="span"
                    px={2}
                    py={0.5}
                    borderRadius="sm"
                    bg="bg.subtle"
                    color="muted"
                    fontSize="xs"
                    whiteSpace="nowrap"
                  >
                    {t(`community.${discussion.discussionKey}.tag`)}
                  </Box>
                </Flex>

                <Text fontSize="sm" fontWeight="medium" mb={3}>
                  {t(`community.${discussion.discussionKey}.title`)}
                </Text>

                <Flex align="center" gap={4} fontSize="xs" color="muted">
                  <Flex align="center" gap={1}>
                    <Box as={LuThumbsUp} boxSize={3.5} />
                    {discussion.likes}
                  </Flex>
                  <Flex align="center" gap={1}>
                    <Box as={LuMessageSquare} boxSize={3.5} />
                    {t("community.replies", { count: discussion.replies })}
                  </Flex>
                  {discussion.solved && (
                    <Box
                      as="span"
                      ml="auto"
                      px={2}
                      py={0.5}
                      borderRadius="sm"
                      bg="green.subtle"
                      color="green.fg"
                      fontWeight="medium"
                    >
                      {t("community.solved")}
                    </Box>
                  )}
                </Flex>
              </Box>
            ))}
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}
