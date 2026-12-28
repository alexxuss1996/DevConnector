import { Textarea } from "@chakra-ui/react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";

export function EditCommentForm({
  initialText,
  onCancel,
  onSave,
}: {
  initialText: string;
  onCancel: () => void;
  onSave: (text: string) => void;
}) {
  const { register, handleSubmit } = useForm<{ text: string }>({
    defaultValues: { text: initialText },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => {
        if (values.text.trim()) onSave(values.text);
      })}
      style={{ display: "grid", gap: 8 }}
    >
      <Textarea {...register("text")} />
      <div style={{ display: "flex", gap: 8 }}>
        <Button type="submit" size="sm" colorPalette="blue">
          Save
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
