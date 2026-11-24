"use client";

import { Box } from "@chakra-ui/react";

import { PageShell } from "@/components/shell/PageShell";
import { CommunityPreview, FinalCta, Hero, Pillars } from "@/components/landing/LandingSections";
import { ApiError } from "@/lib/api/client";
import { useMyProfile } from "@/lib/queries";

export default function HomePage() {
  const { data, error, isLoading } = useMyProfile({ retry: false });

  // `/profiles/me` 401s when signed out and 404s when signed in without a
  // profile yet. Any other failure is treated as signed out so the landing
  // page still offers a way in.
  const signedIn = !!data || (error instanceof ApiError && error.status === 404);
  const session = { signedIn, isLoading };

  return (
    <PageShell maxW="full">
      {/* The hero bleeds to the viewport edges; everything below shares one
          centred column, since PageShell no longer constrains the width. */}
      <Hero {...session} />
      <Box maxW="1200px" mx="auto">
        <Pillars />
        <CommunityPreview />
        <FinalCta {...session} />
      </Box>
    </PageShell>
  );
}
