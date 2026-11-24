import { Card as ChakraCard } from "@chakra-ui/react";
import React from "react";

export const CardRoot = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof ChakraCard.Root>
>(function CardRoot(props, ref) {
  return (
    <ChakraCard.Root
      ref={ref}
      borderRadius="xl"
      boxShadow="sm"
      bg="bg.panel"
      {...props}
    />
  );
});

export const CardHeader = ChakraCard.Header;
export const CardBody = ChakraCard.Body;
export const CardFooter = ChakraCard.Footer;
export const CardTitle = ChakraCard.Title;
export const CardDescription = ChakraCard.Description;

export type CardRootProps = React.ComponentProps<typeof ChakraCard.Root>;
export type CardHeaderProps = React.ComponentProps<typeof ChakraCard.Header>;
export type CardBodyProps = React.ComponentProps<typeof ChakraCard.Body>;
export type CardFooterProps = React.ComponentProps<typeof ChakraCard.Footer>;
export type CardTitleProps = React.ComponentProps<typeof ChakraCard.Title>;
export type CardDescriptionProps = React.ComponentProps<
  typeof ChakraCard.Description
>;
