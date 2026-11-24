import NextLink from "next/link";
import { Box, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import {
  LuArrowRight,
  LuBadgeCheck,
  LuCheck,
  LuMapPin,
  LuMessageSquare,
  LuSearch,
  LuTerminal,
  LuThumbsUp,
  LuUser,
} from "react-icons/lu";

import { Button } from "@/components/ui/button";

const HERO_BG = "#2d3037";
const HERO_FG = "#eef0fa";

/**
 * The `/` landing page, rebuilt from the Stitch "Landing Page (Uber Custom)"
 * screen. There is no register or directory route yet, so every call to action
 * goes to `/login` or the dashboard.
 */
export interface LandingActionsProps {
  signedIn: boolean;
  isLoading: boolean;
  /** The hero band is dark in both colour modes; the closing CTA is not. */
  onDark?: boolean;
}

export function LandingActions({ signedIn, isLoading, onDark = true }: LandingActionsProps) {
  // Show the signed-out action while the session probe runs instead of a
  // skeleton: a marketing page should never render a blank primary button.
  const authed = signedIn && !isLoading;

  return (
    <Flex direction={{ base: "column", sm: "row" }} gap={3} justify="center" w={{ base: "full", sm: "auto" }}>
      <Button size="lg" colorPalette="blue" asChild>
        <NextLink href={authed ? "/dashboard" : "/login"}>
          {authed ? "Open dashboard" : "Sign in"}
        </NextLink>
      </Button>
      <Button
        size="lg"
        variant={onDark ? undefined : "outline"}
        bg={onDark ? "rgba(255, 255, 255, 0.14)" : undefined}
        color={onDark ? HERO_FG : undefined}
        _hover={onDark ? { bg: "rgba(255, 255, 255, 0.22)" } : undefined}
        asChild
      >
        <NextLink href="#features">Explore features</NextLink>
      </Button>
    </Flex>
  );
}

export function Hero(props: LandingActionsProps) {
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

      <Flex position="relative" direction="column" align="center" textAlign="center" maxW="72rem" mx="auto">
        <Heading
          as="h1"
          fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
          lineHeight="1.12"
          letterSpacing="-0.025em"
          fontWeight="semibold"
          maxW="56rem"
        >
          Connect with fellow developers worldwide
        </Heading>
        <Text mt={4} mb={8} fontSize={{ base: "md", md: "lg" }} color="rgba(238, 240, 250, 0.8)" maxW="42rem">
          Create a developer profile/portfolio, share posts and get help from other developers in a focused
          engineering ecosystem.
        </Text>

        <LandingActions {...props} />

        <ProfilePreview />
      </Flex>
    </Box>
  );
}

function ProfilePreview() {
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
        <Flex direction={{ base: "column", lg: "row" }} align={{ lg: "center" }} justify="space-between" gap={5}>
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
                <Box as={LuBadgeCheck} color="primary.solid" boxSize={4} aria-label="Verified" />
              </Flex>
              <Text fontSize="sm" color="muted" truncate>
                Staff Systems Engineer at Vektor Labs
              </Text>
              <Flex align="center" gap={3} mt={1} wrap="wrap" fontSize="xs" color="muted">
                <Flex align="center" gap={1}>
                  <Box as={LuMapPin} boxSize={3} />
                  Berlin, Germany
                </Flex>
                <Flex align="center" gap={1} color="primary.fg">
                  <Box as={LuTerminal} boxSize={3} />
                  github.com/jdoe
                </Flex>
              </Flex>
            </Box>
          </Flex>

          <Flex align="center" gap={4} bg="bg.subtle" px={4} py={2} borderRadius="lg" flexShrink={0}>
            <Stat value="142" label="Posts" />
            <Box h={6} w="1px" bg="border" />
            <Stat value="3.4k" label="Followers" />
            <Box h={6} w="1px" bg="border" />
            <Stat value="98%" label="Help Rate" color="orange.fg" />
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
              Core Tech:
            </Text>
            <Skill label="TypeScript" bg="blue.subtle" color="blue.fg" />
            <Skill label="React" bg="primary.subtle" color="primary.fg" />
            <Skill label="Go" bg="bg.muted" color="fg" />
            <Skill label="Rust" bg="orange.subtle" color="orange.fg" />
            <Skill label="PostgreSQL" bg="bg.muted" color="fg" />
          </Flex>
          <Flex align="center" gap={2} color="muted">
            <Text fontSize="xs" fontWeight="medium">
              2024 Activity:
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

function Stat({ value, label, color }: { value: string; label: string; color?: string }) {
  return (
    <Box textAlign="center">
      <Text fontSize="md" fontWeight="semibold" color={color ?? "fg"} lineHeight="1.2">
        {value}
      </Text>
      <Text fontSize="xs" color="muted">
        {label}
      </Text>
    </Box>
  );
}

function Skill({ label, bg, color }: { label: string; bg: string; color: string }) {
  return (
    <Box as="span" px={2.5} py={1} borderRadius="sm" bg={bg} color={color} fontSize="xs" fontWeight="medium">
      {label}
    </Box>
  );
}

const PILLARS = [
  {
    icon: LuUser,
    tint: "primary",
    title: "Create Developer Profile",
    body: "Showcase your tech stack, GitHub repositories, bio, and experience credentials with automatic stats aggregation.",
    link: "Explore profile features",
  },
  {
    icon: LuMessageSquare,
    tint: "orange",
    title: "Share Knowledge & Posts",
    body: "Engage in technical discussions, code benchmarks, and architectural reviews with an active global community.",
    link: "Browse community feed",
  },
  {
    icon: LuSearch,
    tint: "teal",
    title: "Discover & Network",
    body: "Search developers by real skills (TypeScript, Go, React, Rust, Python) and find collaborators or peers nearby.",
    link: "View directory",
  },
] as const;

export function Pillars() {
  return (
    <Box as="section" id="features" py={{ base: 14, md: 20 }} scrollMarginTop={20}>
      <Flex direction={{ base: "column", md: "row" }} align={{ md: "end" }} justify="space-between" gap={4} mb={10}>
        <Box>
          <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.08em" color="primary.fg" fontWeight="semibold">
            Engineering First
          </Text>
          <Heading as="h2" textStyle="headline-lg" mt={1}>
            Built for developers, by developers
          </Heading>
        </Box>
        <Text fontSize="sm" color="muted" maxW="28rem">
          DevConnector strips away corporate recruiter noise and gives you a clean space to showcase proof of work and
          collaborate.
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
        {PILLARS.map((pillar) => (
          <Flex
            key={pillar.title}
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
                {pillar.title}
              </Heading>
              <Text fontSize="sm" color="muted">
                {pillar.body}
              </Text>
            </Box>
            <Flex align="center" gap={1} mt={5} pt={4} color={`${pillar.tint}.fg`} fontSize="sm" fontWeight="medium">
              {pillar.link}
              <Box as={LuArrowRight} boxSize={4} />
            </Flex>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  );
}

const CHECKS = [
  "Syntax-highlighted markdown code snippets",
  "Direct GitHub repository synchronization",
  "Filter by verified experience level & technology",
];

const DISCUSSIONS = [
  {
    initials: "MK",
    name: "Marcus Keller",
    time: "14m ago",
    tag: "Go / Microservices",
    title: "Optimizing goroutine pool sizes under high-throughput gRPC loads",
    likes: 28,
    replies: 14,
    solved: true,
  },
  {
    initials: "SR",
    name: "Sanya Rao",
    time: "1h ago",
    tag: "React 19 / Next.js",
    title: "Server actions vs Route Handlers: Latency comparisons in edge runtime",
    likes: 45,
    replies: 32,
    solved: false,
  },
];

export function CommunityPreview() {
  return (
    <Box as="section" py={{ base: 14, md: 20 }} borderTopWidth="1px" borderColor="border.muted">
      <Box bg="bg.muted" borderRadius="2xl" p={{ base: 6, md: 10 }}>
        <Flex direction={{ base: "column", lg: "row" }} align="center" gap={{ base: 8, lg: 12 }}>
          <Box flex="1">
            <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.08em" color="primary.fg" fontWeight="semibold">
              Community Discussions
            </Text>
            <Heading as="h2" textStyle="headline-lg" mt={1} mb={3}>
              Real questions answered by verified peers
            </Heading>
            <Text fontSize="sm" color="muted" mb={6}>
              Skip surface-level answers. DevConnector discussions include code reproductions, executable snippets, and
              peer-reviewed solutions.
            </Text>
            <Flex direction="column" gap={3}>
              {CHECKS.map((check) => (
                <Flex key={check} align="center" gap={2} fontSize="sm" color="muted">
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
              ))}
            </Flex>
          </Box>

          <Flex direction="column" gap={4} flex="1" w="full">
            {DISCUSSIONS.map((discussion) => (
              <Box key={discussion.title} bg="bg.panel" borderWidth="1px" borderColor="border.muted" borderRadius="lg" p={5}>
                <Flex align="center" justify="space-between" gap={2} mb={3} wrap="wrap">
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
                      · {discussion.time}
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
                    {discussion.tag}
                  </Box>
                </Flex>

                <Text fontSize="sm" fontWeight="medium" mb={3}>
                  {discussion.title}
                </Text>

                <Flex align="center" gap={4} fontSize="xs" color="muted">
                  <Flex align="center" gap={1}>
                    <Box as={LuThumbsUp} boxSize={3.5} />
                    {discussion.likes}
                  </Flex>
                  <Flex align="center" gap={1}>
                    <Box as={LuMessageSquare} boxSize={3.5} />
                    {discussion.replies} replies
                  </Flex>
                  {discussion.solved && (
                    <Box as="span" ml="auto" px={2} py={0.5} borderRadius="sm" bg="green.subtle" color="green.fg" fontWeight="medium">
                      Solved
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

export function FinalCta(props: LandingActionsProps) {
  return (
    <Box as="section" py={{ base: 16, md: 20 }} borderTopWidth="1px" borderColor="border.muted" textAlign="center">
      <Heading as="h2" textStyle="headline-lg" mb={3}>
        Ready to showcase your engineering journey?
      </Heading>
      <Text fontSize="sm" color="muted" maxW="36rem" mx="auto" mb={8}>
        Join thousands of software engineers who share portfolios, discuss technical challenges, and build professional
        connections daily.
      </Text>
      <LandingActions {...props} onDark={false} />
    </Box>
  );
}
