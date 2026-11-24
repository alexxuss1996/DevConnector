import { Button as ChakraButton } from "@chakra-ui/react";
import React from "react";

export type ButtonProps = React.ComponentProps<typeof ChakraButton>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    return <ChakraButton ref={ref} borderRadius="lg" gap="1.5" {...props} />;
  },
);
