"use client";

import type { PublicProfileSummary } from "@dev-conn/contracts";
import { useTranslations } from "next-intl";
import { Box, Flex, Text } from "@chakra-ui/react";
import { LuArrowRight, LuBuilding2, LuMapPin } from "react-icons/lu";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";

export function ProfileCard({
  profile,
  onOpen,
}: {
  profile: PublicProfileSummary;
  onOpen: (userId: string) => void;
}) {
  const t = useTranslations("developers");
  const role = profile.company
    ? `${profile.status} at ${profile.company}`
    : profile.status;

  return (
    <Box
      as="article"
      data-testid="profile-card"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border.muted"
      borderRadius="xl"
      boxShadow="sm"
      p={{ base: 4, md: 6 }}
      transition="border-color 120ms ease, box-shadow 120ms ease"
      _hover={{ borderColor: "border.emphasized", boxShadow: "md" }}
    >
      <Flex
        direction={{ base: "column", lg: "row" }}
        align={{ base: "start", lg: "center" }}
        justify="space-between"
        gap={5}
      >
        <Flex gap={4} align="start" flex="1" minW={0} w="full">
          <Avatar
            name={profile.userId.name}
            boxSize={16}
            rounded="xl"
            flexShrink={0}
          />

          <Box flex="1" minW={0}>
            <Button
              data-testid="profile-open"
              variant="plain"
              onClick={() => onOpen(profile.userId._id)}
              h="auto"
              p={0}
              display="block"
              w="full"
              textAlign="left"
              textStyle="headline-sm"
              color="fg"
              _hover={{ color: "blue.solid" }}
            >
              {profile.userId.name ?? "Developer"}
            </Button>

            <Flex align="center" gap={1.5} mt={1} color="blue.solid">
              <Box as={LuBuilding2} boxSize={4} color="muted" flexShrink={0} />
              <Text fontSize="sm" fontWeight="medium">
                {role}
              </Text>
            </Flex>

            {profile.location && (
              <Flex align="center" gap={1} mt={1} color="muted">
                <Box as={LuMapPin} boxSize={3.5} flexShrink={0} />
                <Text fontSize="xs">{profile.location}</Text>
              </Flex>
            )}
          </Box>
        </Flex>

        <Flex
          direction="column"
          gap={4}
          align={{ base: "start", lg: "flex-end" }}
          w={{ base: "full", lg: "72" }}
          flexShrink={0}
        >
          <Flex gap={1.5} wrap="wrap" justify={{ lg: "flex-end" }}>
            {profile.skills.map((skill) => (
              <Tag
                key={skill}
                size="sm"
                variant="subtle"
                colorPalette="blue"
                className="dc-mono"
              >
                {skill}
              </Tag>
            ))}
          </Flex>

          <Button
            size="sm"
            colorPalette="blue"
            w={{ base: "full", lg: "auto" }}
            onClick={() => onOpen(profile.userId._id)}
          >
            {t("viewProfile")}
            <Box as={LuArrowRight} boxSize={4} />
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
}