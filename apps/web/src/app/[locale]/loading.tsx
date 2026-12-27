import { useTranslations } from "next-intl";

import { SkeletonText } from "@/components/ui/skeleton";

/**
 * Suspense fallback for the root segment. `role="status"` is what announces
 * the wait to a screen reader — a bare skeleton is decoration.
 */
export default function Loading() {
  const t = useTranslations("common");
  return (
    <div role="status" aria-label={t("loading")}>
      <SkeletonText noOfLines={3} />
    </div>
  );
}
