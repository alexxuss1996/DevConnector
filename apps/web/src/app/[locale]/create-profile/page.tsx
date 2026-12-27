"use client";

import { Suspense, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

import { Link, useRouter } from "@/i18n/navigation";
import { Flex, Input, Stack, Text, Textarea } from "@chakra-ui/react";

import { PageShell } from "@/components/shell/PageShell";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { NativeSelectField, NativeSelectRoot } from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  TagsInputControl,
  TagsInputInput,
  TagsInputItem,
  TagsInputRoot,
} from "@/components/ui/tags-input";
import { useApiErrorMessage } from "@/i18n/api-errors";
import { ApiError } from "@/lib/api/client";
import { safeNextPath } from "@/lib/auth-redirect";
import { useCreateProfileMutation, useMyProfile } from "@/lib/queries";

// Same list the Stitch "Create Profile" screen offers. Values are what the API
// stores; only labels are translated.
const STATUSES = [
  { value: "Developer", key: "developer" },
  { value: "Junior Developer", key: "juniorDeveloper" },
  { value: "Senior Developer", key: "seniorDeveloper" },
  { value: "Lead Architect", key: "leadArchitect" },
  { value: "Engineering Manager", key: "engineeringManager" },
  { value: "Student or Learning", key: "studentOrLearning" },
  { value: "Instructor", key: "instructor" },
  { value: "Intern", key: "intern" },
  { value: "Other", key: "other" },
] as const;

function CreateProfileForm() {
  const t = useTranslations("profile");
  const common = useTranslations("common");
  const apiError = useApiErrorMessage();
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));
  const { data, error, isLoading } = useMyProfile({ retry: false });
  const create = useCreateProfileMutation();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillsMissing, setSkillsMissing] = useState(false);

  const signedOut = error instanceof ApiError && error.status === 401;
  // 404 is not a failure: it is the expected answer for a signed-in user who
  // has no profile yet, which is exactly who this page is for.
  const noProfileYet = error instanceof ApiError && error.status === 404;

  // Session lost: sign in first, then come back here.
  useEffect(() => {
    if (signedOut) {
      router.replace(`/login?next=${encodeURIComponent(`/create-profile?next=${next}`)}`);
    }
  }, [signedOut, router, next]);

  // Already onboarded: this page has nothing to do.
  useEffect(() => {
    if (data) router.replace(next);
  }, [data, router, next]);

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (skills.length === 0) {
      setSkillsMissing(true);
      return;
    }
    setSkillsMissing(false);
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    try {
      await create.mutateAsync({
        status: text("status"),
        skills,
        company: text("company") || undefined,
        location: text("location") || undefined,
        githubusername: text("githubusername") || undefined,
        bio: text("bio") || undefined,
      });
      router.replace(next);
    } catch {
      // The mutation's error renders below through `create.error`.
    }
  }

  if (isLoading || signedOut || data) {
    return (
      <PageShell maxW="560px">
        <Skeleton height="32px" />
      </PageShell>
    );
  }

  if (error && !noProfileYet) {
    return (
      <PageShell maxW="560px">
        <Stack gap={3}>
          <Text color="muted">{common("sessionCheckFailed")}</Text>
          <Button asChild variant="outline" alignSelf="flex-start">
            <Link href="/login">{t("backToSignIn")}</Link>
          </Button>
        </Stack>
      </PageShell>
    );
  }

  return (
    <PageShell maxW="560px">
      <Stack gap={1} mb={6}>
        <Text textStyle="label-sm" color="primary.fg" textTransform="uppercase" letterSpacing="wider">
          {t("onboarding")}
        </Text>
        <Text as="h1" textStyle="headline-lg">
          {t("title")}
        </Text>
        <Text color="muted">{t("description")}</Text>
      </Stack>

      <form onSubmit={onSubmit}>
        <Stack
          gap={5}
          bg="bg.panel"
          borderWidth="1px"
          borderColor="border.muted"
          borderRadius="xl"
          boxShadow="sm"
          p={{ base: 5, md: 8 }}
        >
          <Field label={t("status")} required>
            <NativeSelectRoot>
              <NativeSelectField
                name="status"
                items={STATUSES.map(({ value, key }) => ({
                  value,
                  label: t(`statuses.${key}`),
                }))}
                defaultValue="Developer"
              />
            </NativeSelectRoot>
          </Field>

          <Field label={t("skills")} required errorText={skillsMissing ? t("skillsRequired") : undefined}>
            <TagsInputRoot
              value={skills}
              onValueChange={(details) => setSkills(details.value)}
              maxLength={50}
              validate={(details) => details.inputValue.trim().length > 0}
            >
              <TagsInputControl>
                {skills.map((skill, index) => (
                  <TagsInputItem key={skill} value={skill} index={index}>
                    {skill}
                  </TagsInputItem>
                ))}
                <TagsInputInput placeholder={t("skillsPlaceholder")} />
              </TagsInputControl>
            </TagsInputRoot>
          </Field>

          <Field label={t("company")} helperText={t("companyHelper")}>
            <Input name="company" placeholder={t("companyPlaceholder")} maxLength={200} />
          </Field>

          <Field label={t("location")} helperText={t("locationHelper")}>
            <Input name="location" placeholder={t("locationPlaceholder")} maxLength={200} />
          </Field>

          <Field label={t("github")} helperText={t("githubHelper")}>
            <Input name="githubusername" placeholder={t("githubPlaceholder")} maxLength={39} />
          </Field>

          <Field label={t("bio")}>
            <Textarea name="bio" rows={4} maxLength={500} placeholder={t("bioPlaceholder")} />
          </Field>

          {create.error && (
            <Text role="alert" color="red.500" fontSize="sm">
              {apiError(create.error, "profile.createFailed")}
            </Text>
          )}

          <Flex justify="space-between" gap={3} wrap="wrap">
            <Button asChild variant="ghost">
              <Link href="/">{t("cancel")}</Link>
            </Button>
            <Button type="submit" colorPalette="blue" loading={create.isPending}>
              {t("submit")}
            </Button>
          </Flex>
        </Stack>
      </form>
    </PageShell>
  );
}

export default function CreateProfilePage() {
  // useSearchParams needs a Suspense boundary or the production build fails.
  return (
    <Suspense fallback={<Skeleton height="32px" />}>
      <CreateProfileForm />
    </Suspense>
  );
}
