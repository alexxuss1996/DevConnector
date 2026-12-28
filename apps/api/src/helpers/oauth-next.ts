/**
 * The maximum length a preserved OAuth destination may have. Cookie and
 * header sizes are bounded well below this; longer values are rejected so
 * they cannot be stored in a cookie or used in a redirect.
 */
const MAX_NEXT_LENGTH = 2048;

/**
 * Validates an OAuth `next` destination: a same-site path only.
 *
 * Rejects non-strings, values that are not absolute paths, protocol-relative
 * URLs, values containing CR/LF (header injection), values that smuggle an
 * absolute URL into the query, and over-long values.
 * Returns the path when valid, null otherwise.
 */
function hasUnsafeChars(value: string): boolean {
  return [...value].some((char) => {
    const code = char.charCodeAt(0);
    return char === "\\" || code < 0x20 || code === 0x7f;
  });
}

export function safeOAuthNext(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (value.length === 0 || value.length > MAX_NEXT_LENGTH) return null;
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  // Backslashes and control characters are normalized by browsers/headers,
  // letting `/\evil.example` behave like `//evil.example`.
  if (hasUnsafeChars(value)) return null;
  if (/https?:/i.test(value)) return null;
  return value;
}
