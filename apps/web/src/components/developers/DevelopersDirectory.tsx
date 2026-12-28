"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Box, Flex, Heading, Input, Stack, Text } from "@chakra-ui/react";
import { LuSearch, LuUsers } from "react-icons/lu";

import { ProfileCard } from "./ProfileCard";
import { ProfileDetailDialog } from "./ProfileDetailDialog";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  NativeSelectField,
  NativeSelectRoot,
} from "@/components/ui/native-select";
import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfiles } from "@/lib/queries";

const PAGE_SIZE = 12;
const ALL_SKILLS = "all";

type Sort = "recent" | "alphabetical";

export function DevelopersDirectory() {
  const t = useTranslations("developers");
  const common = useTranslations("common");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState(ALL_SKILLS);
  const [sort, setSort] = useState<Sort>("recent");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data, error, isLoading, refetch } = useProfiles({
    page,
    limit: PAGE_SIZE,
  });

  const profiles = data?.profiles ?? [];

  const skills = [
    ...new Set(profiles.flatMap((profile) => profile.skills)),
  ].sort((a, b) => a.localeCompare(b));

  const visible = (() => {
    const term = query.trim().toLowerCase();
    const filtered = profiles.filter((profile) => {
      if (skill !== ALL_SKILLS && !profile.skills.includes(skill)) return false;
      if (!term) return true;
      const haystack = [
        profile.userId.name ?? "",
        profile.status,
        profile.company ?? "",
        profile.location ?? "",
        ...profile.skills,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
    if (sort === "alphabetical") {
      return [...filtered].sort((a, b) =>
        (a.userId.name ?? "").localeCompare(b.userId.name ?? ""),
      );
    }
    return filtered;
  })();

  const total = data?.total ?? 0;
  const filtering = query.trim() !== "" || skill !== ALL_SKILLS;

  const clearFilters = () => {
    setQuery("");
    setSkill(ALL_SKILLS);
  };

  return (
    <Stack gap={8}>
      <Box
        bg="bg.subtle"
        borderRadius="xl"
        p={{ base: 5, md: 8 }}
        borderWidth="1px"
        borderColor="border.muted"
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          align={{ base: "start", md: "end" }}
          justify="space-between"
          gap={5}
        >
          <Box>
            <Flex
              as="span"
              display="inline-flex"
              align="center"
              gap={1.5}
              px={2.5}
              py={1}
              borderRadius="full"
              bg="primary.subtle"
              color="primary.fg"
              className="dc-mono"
              fontSize="xs"
              fontWeight="medium"
            >
              <Box as={LuUsers} boxSize={3.5} />
              {t("eyebrow")}
            </Flex>
            <Heading as="h1" textStyle="headline-lg" mt={3}>
              {t("title")}
            </Heading>
            <Flex align="center" gap={2} mt={1} color="muted">
              <Box as={LuUsers} boxSize={4.5} color="blue.solid" flexShrink={0} />
              <Text>{t("subtitle")}</Text>
            </Flex>
          </Box>

          <Flex
            align="center"
            gap={2}
            bg="bg.panel"
            borderWidth="1px"
            borderColor="border.muted"
            borderRadius="lg"
            boxShadow="sm"
            px={3}
            py={1.5}
            flexShrink={0}
          >
            <Text fontSize="sm" color="muted" whiteSpace="nowrap">
              {t("sortLabel")}
            </Text>
            <NativeSelectRoot size="sm" variant="plain" width="10rem">
              <NativeSelectField
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                aria-label={t("sortLabel")}
                items={[
                  { value: "recent", label: t("sortRecent") },
                  { value: "alphabetical", label: t("sortAlphabetical") },
                ]}
              />
            </NativeSelectRoot>
          </Flex>
        </Flex>

        <Stack
          gap={4}
          mt={6}
          bg="bg.panel"
          borderWidth="1px"
          borderColor="border.muted"
          borderRadius="xl"
          boxShadow="sm"
          p={{ base: 4, md: 5 }}
        >
          <Box position="relative">
            <Box
              as={LuSearch}
              position="absolute"
              left={4}
              top="50%"
              transform="translateY(-50%)"
              boxSize={4}
              color="fg.subtle"
              pointerEvents="none"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchLabel")}
              bg="bg.subtle"
              pl={11}
              w="full"
            />
          </Box>

          {skills.length > 0 && (
            <Flex align="center" gap={2} wrap="wrap">
              <Text fontSize="xs" color="muted" mr={1}>
                {t("skillLabel")}
              </Text>
              {[ALL_SKILLS, ...skills].map((value) => (
                <Button
                  key={value}
                  size="xs"
                  borderRadius="full"
                  colorPalette="blue"
                  variant={skill === value ? "solid" : "subtle"}
                  onClick={() => setSkill(value)}
                >
                  {value === ALL_SKILLS ? t("skillAll") : value}
                </Button>
              ))}
            </Flex>
          )}
        </Stack>
      </Box>

      {isLoading && (
        <Stack gap={4}>
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} height="140px" borderRadius="xl" />
          ))}
        </Stack>
      )}

      {!isLoading && error && (
        <EmptyState title={t("errorTitle")} description={t("errorDescription")}>
          <Button
            colorPalette="blue"
            variant="outline"
            mt={4}
            onClick={() => refetch()}
          >
            {common("tryAgain")}
          </Button>
        </EmptyState>
      )}

      {!isLoading && !error && visible.length === 0 && (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")}>
          {filtering && (
            <Button
              colorPalette="blue"
              variant="outline"
              mt={4}
              onClick={clearFilters}
            >
              {t("clearFilters")}
            </Button>
          )}
        </EmptyState>
      )}

      {!isLoading && !error && visible.length > 0 && (
        <>
          <Stack gap={4}>
            {visible.map((profile) => (
              <ProfileCard
                key={profile._id}
                profile={profile}
                onOpen={setSelectedId}
              />
            ))}
          </Stack>

          <Flex
            justify="space-between"
            align="center"
            wrap="wrap"
            gap={3}
          >
            <Text className="dc-mono" fontSize="xs" color="muted">
              {t("showing", {
                count: filtering ? visible.length : profiles.length,
                total,
              })}
            </Text>
            {total > PAGE_SIZE && (
              <PaginationRoot
                count={total}
                page={page}
                pageSize={PAGE_SIZE}
                onPageChange={(details) => setPage(details.page)}
              >
                <Flex gap={1} align="center">
                  <PaginationPrevTrigger />
                  <PaginationItems />
                  <PaginationNextTrigger />
                </Flex>
              </PaginationRoot>
            )}
          </Flex>
        </>
      )}

      {selectedId && (
        <ProfileDetailDialog
          userId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </Stack>
  );
}
