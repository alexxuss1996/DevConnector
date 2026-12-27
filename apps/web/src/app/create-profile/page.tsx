"use client";

import { Suspense, useEffect, useState } from "react";
import NextLink from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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
import { ApiError } from "@/lib/api/client";
import { safeNextPath } from "@/lib/auth-redirect";
import { useCreateProfileMutation, useMyProfile } from "@/lib/queries";

// Same list the Stitch "Create Profile" screen offers.
const STATUSES = [
  "Developer",
  "Junior Developer",
  "Senior Developer",
  "Lead Architect",
  "Engineering Manager",
  "Student or Learning",
  "Instructor",
  "Intern",
  "Other",
] as const;

function CreateProfileForm() {
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));
  const { data, error, isLoading } = useMyProfile({ retry: false });
  const create = useCreateProfileMutation();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillsError, setSkillsError] = useState<string | null>(null);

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
      setSkillsError("Add at least one skill.");
      return;
    }
    setSkillsError(null);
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
          <Text color="muted">Could not check your session. Try again.</Text>
          <Button asChild variant="outline" alignSelf="flex-start">
            <NextLink href="/login">Back to sign in</NextLink>
          </Button>
        </Stack>
      </PageShell>
    );
  }

  return (
    <PageShell maxW="560px">
      <Stack gap={1} mb={6}>
        <Text textStyle="label-sm" color="primary.fg" textTransform="uppercase" letterSpacing="wider">
          Profile onboarding
        </Text>
        <Text as="h1" textStyle="headline-lg">
          Create your profile
        </Text>
        <Text color="muted">
          Give us an idea of where you are at in your career and build your
          developer portfolio to connect with fellow engineers.
        </Text>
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
          <Field label="Professional status" required>
            <NativeSelectRoot>
              <NativeSelectField name="status" items={[...STATUSES]} defaultValue="Developer" />
            </NativeSelectRoot>
          </Field>

          <Field label="Skills" required errorText={skillsError ?? undefined}>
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
                <TagsInputInput placeholder="Add a skill (press Enter)…" />
              </TagsInputControl>
            </TagsInputRoot>
          </Field>

          <Field label="Company" helperText="Your own company or one you work for.">
            <Input name="company" placeholder="e.g. Acme Corp" maxLength={200} />
          </Field>

          <Field label="Location" helperText="City & state suggested (e.g. Boston, MA).">
            <Input name="location" placeholder="e.g. Seattle, WA" maxLength={200} />
          </Field>

          <Field label="GitHub username" helperText="Syncs your latest public repositories.">
            <Input name="githubusername" placeholder="e.g. johndoe" maxLength={39} />
          </Field>

          <Field label="Professional bio">
            <Textarea name="bio" rows={4} maxLength={500} placeholder="Tell other developers about yourself." />
          </Field>

          {create.error && (
            <Text role="alert" color="red.500" fontSize="sm">
              {create.error instanceof ApiError
                ? create.error.message
                : "Could not create your profile."}
            </Text>
          )}

          <Flex justify="space-between" gap={3} wrap="wrap">
            <Button asChild variant="ghost">
              <NextLink href="/">Cancel</NextLink>
            </Button>
            <Button type="submit" colorPalette="blue" loading={create.isPending}>
              Create profile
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
