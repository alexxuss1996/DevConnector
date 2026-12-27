import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { mergeMessages } from "./messages";

type Tree = { [key: string]: string | Tree };

function leafPaths(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [path] : leafPaths(value, path);
  });
}

function valueAt(tree: Tree, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (node, key) =>
        node && typeof node === "object"
          ? (node as Record<string, unknown>)[key]
          : undefined,
      tree,
    );
}

function readCatalog(locale: string): Tree {
  return JSON.parse(
    readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf8"),
  ) as Tree;
}

describe("mergeMessages", () => {
  it("overrides translated leaves", () => {
    expect(
      mergeMessages({ a: "A", nested: { b: "B" } }, { nested: { b: "Hola" } }),
    ).toEqual({ a: "A", nested: { b: "Hola" } });
  });

  it("keeps English leaves missing from the translation", () => {
    const merged = mergeMessages({ a: "A", nested: { b: "B" } }, {});
    expect(merged).toEqual({ a: "A", nested: { b: "B" } });
  });
});

describe("message catalogs", () => {
  it.each(["es", "uk"])("%s has every English key", (locale) => {
    const en = readCatalog("en");
    const catalog = readCatalog(locale);
    for (const path of leafPaths(en)) {
      expect(valueAt(catalog, path), path).toEqual(expect.any(String));
      expect(valueAt(catalog, path), path).not.toBe("");
    }
  });
});
