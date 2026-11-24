import { Badge as ChakraBadge } from "@chakra-ui/react";
import React from "react";

export type BadgeProps = React.ComponentProps<typeof ChakraBadge>;

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(props, ref) {
    return <ChakraBadge ref={ref} borderRadius="full" {...props} />;
  },
);
