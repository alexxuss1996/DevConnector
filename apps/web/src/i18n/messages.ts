import en from "../../messages/en.json";
import es from "../../messages/es.json";
import uk from "../../messages/uk.json";
import type { Locale } from "./routing";

export type MessageTree = { [key: string]: string | MessageTree };

const catalogs: Record<Locale, MessageTree> = { en, es, uk };

function isTree(value: unknown): value is MessageTree {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function mergeMessages(base: MessageTree, override: MessageTree): MessageTree {
  const merged: MessageTree = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = merged[key];
    merged[key] =
      isTree(baseValue) && isTree(value) ? mergeMessages(baseValue, value) : value;
  }
  return merged;
}

export function getMessages(locale: Locale): MessageTree {
  return mergeMessages(catalogs.en, catalogs[locale]);
}
