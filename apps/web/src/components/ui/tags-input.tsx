"use client";

import { TagsInput as ChakraTagsInput } from "@chakra-ui/react";
import { CloseButton } from "@/components/ui/close-button";
import React from "react";

interface TagsInputControlProps extends ChakraTagsInput.ControlProps {
  clearable?: boolean;
}

export const TagsInputControl = React.forwardRef<
  HTMLDivElement,
  TagsInputControlProps
>(function TagsInputControl(props, ref) {
  const { children, clearable, ...rest } = props;
  return (
    <ChakraTagsInput.Control {...rest} ref={ref}>
      {children}
      {clearable && <TagsInputClearTrigger />}
    </ChakraTagsInput.Control>
  );
});

const TagsInputClearTrigger = React.forwardRef<
  HTMLButtonElement,
  ChakraTagsInput.ClearTriggerProps
>(function TagsInputClearTrigger(props, ref) {
  return (
    <ChakraTagsInput.ClearTrigger asChild {...props} ref={ref}>
      <CloseButton
        size="xs"
        variant="plain"
        focusVisibleRing="inside"
        focusRingWidth="2px"
        pointerEvents="auto"
      />
    </ChakraTagsInput.ClearTrigger>
  );
});

export const TagsInputItem = React.forwardRef<
  HTMLDivElement,
  ChakraTagsInput.ItemProps
>(function TagsInputItem(props, ref) {
  const { children, ...rest } = props;
  return (
    <ChakraTagsInput.Item {...rest} ref={ref}>
      <ChakraTagsInput.ItemText>{children}</ChakraTagsInput.ItemText>
      <ChakraTagsInput.ItemDeleteTrigger asChild>
        <CloseButton
          size="2xs"
          variant="plain"
          focusVisibleRing="inside"
          focusRingWidth="2px"
          pointerEvents="auto"
        />
      </ChakraTagsInput.ItemDeleteTrigger>
    </ChakraTagsInput.Item>
  );
});

export const TagsInputRoot = React.forwardRef<
  HTMLDivElement,
  ChakraTagsInput.RootProps
>(function TagsInputRoot(props, ref) {
  return <ChakraTagsInput.Root {...props} ref={ref} />;
});

export const TagsInputItemText: typeof ChakraTagsInput.ItemText =
  ChakraTagsInput.ItemText;
export const TagsInputItemPreview: typeof ChakraTagsInput.ItemPreview =
  ChakraTagsInput.ItemPreview;
export const TagsInputItemInput: typeof ChakraTagsInput.ItemInput =
  ChakraTagsInput.ItemInput;
export const TagsInputItemContext: typeof ChakraTagsInput.ItemContext =
  ChakraTagsInput.ItemContext;
export const TagsInputRootProvider: typeof ChakraTagsInput.RootProvider =
  ChakraTagsInput.RootProvider;
export const TagsInputPropsProvider: typeof ChakraTagsInput.PropsProvider =
  ChakraTagsInput.PropsProvider;
export const TagsInputLabel: typeof ChakraTagsInput.Label =
  ChakraTagsInput.Label;
export const TagsInputInput: typeof ChakraTagsInput.Input =
  ChakraTagsInput.Input;
export const TagsInputContext: typeof ChakraTagsInput.Context =
  ChakraTagsInput.Context;
export const TagsInputHiddenInput: typeof ChakraTagsInput.HiddenInput =
  ChakraTagsInput.HiddenInput;
