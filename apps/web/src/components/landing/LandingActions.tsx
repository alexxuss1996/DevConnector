import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Flex } from "@chakra-ui/react";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { HERO_FG } from "./constants";

export interface LandingActionsProps {
  signedIn: boolean;
  isLoading: boolean;
  /** The hero band is dark in both colour modes; the closing CTA is not. */
  onDark?: boolean;
}

export function LandingActions({
  signedIn,
  isLoading,
  onDark = true,
}: LandingActionsProps) {
  const t = useTranslations("landing");
  // Show the signed-out action while the session probe runs instead of a
  // skeleton: a marketing page should never render a blank primary button.
  const authed = signedIn && !isLoading;

  return (
    <Flex
      direction={{ base: "column", sm: "row" }}
      gap={3}
      justify="center"
      w={{ base: "full", sm: "auto" }}
    >
      <Button size="lg" colorPalette="blue" asChild>
        <Link href={authed ? "/dashboard" : "/register"}>
          {authed ? t("openDashboard") : t("signUp")}
        </Link>
      </Button>
      <Button
        size="lg"
        variant={onDark ? undefined : "outline"}
        bg={onDark ? "rgba(255, 255, 255, 0.14)" : undefined}
        color={onDark ? HERO_FG : undefined}
        _hover={onDark ? { bg: "rgba(255, 255, 255, 0.22)" } : undefined}
        asChild
      >
        <NextLink href="#">{t("connectWithDevs")}</NextLink>
      </Button>
    </Flex>
  );
}
