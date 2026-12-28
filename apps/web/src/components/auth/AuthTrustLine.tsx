import { useTranslations } from "next-intl";
import { Flex, Text } from "@chakra-ui/react";

/** Micro-trust line shared by the Stitch auth screens. */
export function AuthTrustLine() {
  const t = useTranslations("auth");

  return (
    <Flex justify="center" gap={3} textStyle="label-sm" color="muted">
      <Text as="span">{t("trust.encrypted")}</Text>
      <Text as="span" aria-hidden>
        •
      </Text>
      <Text as="span">{t("trust.secure")}</Text>
    </Flex>
  );
}
