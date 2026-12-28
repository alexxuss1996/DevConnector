import { Box, Flex, Text } from "@chakra-ui/react";

/** Hairline rule with an uppercase label, between the social and email forms. */
export function AuthDivider({ label }: { label: string }) {
  return (
    <Flex align="center" gap={3}>
      <Box flex="1" h="1px" bg="border.muted" />
      <Text
        textStyle="label-sm"
        textTransform="uppercase"
        letterSpacing="wider"
        color="muted"
        whiteSpace="nowrap"
      >
        {label}
      </Text>
      <Box flex="1" h="1px" bg="border.muted" />
    </Flex>
  );
}
