"use client";

import { Flex, Image } from "@chakra-ui/react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { LuChevronDown } from "react-icons/lu";

import { Button } from "@/components/ui/button";
import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";
import { usePathname, useRouter } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";

const FLAGS: Record<Locale, string> = {
  en: "/flags/gb.svg",
  es: "/flags/es.svg",
  uk: "/flags/ua.svg",
};

const NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  uk: "Українська",
};

export function LocaleSwitcher() {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  function switchLocale(next: Locale) {
    if (next === locale) return;
    router.replace(
      query ? { pathname, query } : { pathname },
      { locale: next },
    );
  }

  return (
    <MenuRoot positioning={{ placement: "bottom-end" }}>
      <MenuTrigger asChild>
        <Button variant="ghost" size="sm" px={2} aria-label={t("language")}>
          <Flex align="center" gap={1.5}>
            <Image
              src={FLAGS[locale]}
              alt=""
              width="18px"
              height="12px"
              borderRadius="2px"
              objectFit="cover"
              aria-hidden
            />
            <LuChevronDown />
          </Flex>
        </Button>
      </MenuTrigger>
      <MenuContent minW="auto">
        {routing.locales.map((option) => (
          <MenuItem
            key={option}
            value={option}
            onClick={() => switchLocale(option)}
          >
            <Flex align="center" gap={2}>
              <Image
                src={FLAGS[option]}
                alt=""
                width="18px"
                height="12px"
                borderRadius="2px"
                objectFit="cover"
                aria-hidden
              />
              {NAMES[option]}
            </Flex>
          </MenuItem>
        ))}
      </MenuContent>
    </MenuRoot>
  );
}
