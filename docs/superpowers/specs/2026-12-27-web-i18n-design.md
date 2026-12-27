# Web i18n (en / es / uk) — Design Spec

Date: 2026-12-27
Status: draft — awaiting approval
Approach: A — `next-intl` with locale-prefixed URLs (`as-needed`)

## 1. Intent

Make `apps/web` usable in English (default), Spanish (`es`) and Ukrainian
(`uk`), across the whole app, translated incrementally without changing the
existing backend (`apps/api`, `packages/contracts`) or breaking English URLs.

## 2. Goals

- Users can switch language from the site header on every page.
- English URLs stay unchanged (`/login`, `/register`, `/`); Spanish and
  Ukrainian are prefixed (`/es/login`, `/uk/login`).
- Locale is preserved across navigation, redirects (`next`), reloads and
  shared links.
- UI chrome, landing, auth and protected pages are translated screen by screen.
- Missing translations fall back to English, not raw message keys.
- Tests keep passing, with a shared i18n test wrapper for touched components.

## 3. Non-goals

- No backend-wide localization: API error messages, emails, validation schemas
  stay English server-side. Small backend edits needed for locale-aware
  redirects are allowed; contracts and unrelated routes are not touched.
- No new locales beyond `en`, `es`, `uk`.
- No TMS / CMS integration; dictionaries live in the repo.
- No translated URL slugs, domain-per-locale routing, or RTL support.
- No translated user-generated content (posts, profiles, names).

## 4. Anti-goals

- Big-bang translation of every component in one change.
- Re-implementing routing, plurals, date/number formatting or message loading
  by hand.
- Replacing English routes with `/en/...` and breaking existing bookmarks/tests.
- Touching unrelated in-flight changes in the working tree.

## 5. Constraints

- `apps/web`: Next 16 App Router, React 19, Chakra, TanStack Query, nuqs,
  vitest + Playwright. Next 16 uses `proxy.ts` (formerly `middleware.ts`) and
  async route params.
- Most components are `"use client"`; text is hardcoded English today.
- `lang="en"` is fixed in `app/layout.tsx`; no locale routing exists.
- API errors are `ApiError` with `status`, `code`, English `message`.
- Existing E2E and unit tests assert English text and unprefixed paths.

## 6. Approaches considered

| Approach | Trade-offs | Decision |
| --- | --- | --- |
| **A. `next-intl`, `[locale]` segment, `localePrefix: 'as-needed'`** | Standard App Router support, ICU messages, plurals/formatting, client + server. Cost: one-time route move, dependency, tests need provider wrapper. English URLs stay stable. | **Chosen** |
| B. `next-intl`, cookie-only locale, no URL prefixes | No route move, but no shareable localized links, weaker SEO, metadata per locale harder. | Rejected |
| C. Custom JSON dictionaries + context | No dependency, but reimplements routing, plurals, formatting and server support. | Rejected |

## 7. Architecture

### Routing and config

- `next.config.js`: wrap config with `createNextIntlPlugin`.
- `src/i18n/routing.ts`: `defineRouting({ locales: ['en', 'es', 'uk'], defaultLocale: 'en', localePrefix: 'as-needed' })`.
- `src/i18n/request.ts`: load messages for the requested locale; deep-merge
  selected locale over English so missing keys fall back to English.
- `src/i18n/navigation.ts`: typed `Link`, `redirect`, `usePathname`, `useRouter`
  from `createNavigation(routing)`.
- `src/proxy.ts`: `next-intl` middleware with matcher excluding `_next`,
  static files, `favicon.ico`, API paths and dotted files. Handles locale
  negotiation, locale cookie and prefix redirects.

### App structure

- Move routes under `src/app/[locale]/`: root `layout.tsx`, `error.tsx`,
  `loading.tsx`, landing, auth and protected pages.
- `[locale]/layout.tsx` sets `<html lang={locale}>`, `NextIntlClientProvider`
  around `Provider`, and localized `generateMetadata`. Invalid locales return
  404 (`notFound`).
- Existing `Provider` keeps Chakra/Query/nuqs; i18n provider wraps it in the
  locale layout.
- Locale switcher: a Chakra menu in `SiteHeader` using local flag images
  (`public/flags/gb.svg` for `en`, `es.svg`, `ua.svg`) with items `English`,
  `Español`, `Українська`. Switching calls localized `router.replace` with the
  current pathname + query and `{ locale }`, preserving the page.

### Navigation and redirects

- Internal links and imperative navigation use `src/i18n/navigation.ts`
  instead of `next/link` / `next/navigation` `useRouter`/`usePathname`.
  `useSearchParams` may stay from `next/navigation`.
- `loginHref`, protected-layout redirects and post-login `next` stay
  locale-neutral paths; localized router adds/removes the prefix. `safeNextPath`
  still only accepts single-slash paths (reject `//`, absolute URLs, and
  locale-prefixed forms are fine as plain paths).
- Logout/landing navigation continues to resolve to the current/default locale
  via routing config; no hardcoded `/es` or `/uk`.
- `nuqs` query URLs remain on the current localized pathname; verify deep links
  with `?postId=` / `?userId=` / pagination.
- Google sign-in preserves the current localized page (`next`, including
  `/es/...` or `/uk/...`). `GoogleAuthButton` passes the validated same-site
  target into the OAuth start URL; the API callback carries it through the
  signed OAuth state (or equivalent short-lived signed cookie) and redirects
  there after setting auth cookies. Invalid/absent targets fall back to
  `FRONTEND_URL`. Error redirects append `?error=...` to the same target. This
  is a small, isolated change to `apps/api/src/routes/auth/google.ts` (and the
  Google start route if needed) plus API tests; no contract changes.

### Messages

- `apps/web/messages/en.json`, `es.json`, `uk.json`, namespaced by area
  (`common`, `nav`, `landing`, `auth`, `dashboard`, `profile`, `posts`,
  `errors`).
- Screens are converted one at a time: extract literal copy into `en.json`
  and add `es`/`uk` entries in the same change. Untranslated screens keep
  literal English until converted; once converted, all three keys exist.
- Use ICU interpolation for dynamic values (names, counts, dates). Plurals use
  ICU `plural` syntax.
- Dates/numbers use `next-intl` formatters where the screen is converted;
  date-fns locale objects only where date-fns remains necessary.
- No persistence of user language preference beyond next-intl's locale cookie.

### API errors and validation

- Backend unchanged. Client maps known `ApiError.code` values to
  `errors.<CODE>` keys when the screen is converted; unknown codes fall back
  to the server's English `message` (or generic localized fallback if empty).
- Client-side form validation messages use translation keys where forms
  already validate in JS; server validation responses stay English in phase 1
  and are mapped by code where available.
- Auth forms keep native HTML `required` / `minLength` validation in phase 1.
  Browser validation bubbles follow the browser UI language, not the app
  locale; localized inline errors can replace this later if needed.

### Tests

- Add a shared vitest render/wrapper helper providing
  `NextIntlClientProvider` with English messages; update touched component
  tests to use it. Mock `@/i18n/navigation` alongside existing
  `next/navigation` mocks where needed.
- Add unit tests for dictionary key parity (all `es`/`uk` keys exist or fall
  back) and locale routing config (`as-needed`).
- Existing English E2E paths must keep passing. Add E2E smoke: `/es` and `/uk`
  load, switcher changes locale and preserves page, English URLs unprefixed.
- API unit tests for the Google callback: valid same-site target preserved,
  unsafe/external/absent target falls back to `FRONTEND_URL`, error redirects
  keep the target.
- Storybook: add i18n decorator if stories for converted components break.

### Rollout phases

1. **Foundation + chrome/auth**: dependency/config/proxy, route move,
   provider, metadata, switcher, test wrapper. Translate `SiteHeader`,
   `SiteFooter`, status/empty states, landing page, login/register/create-profile
   auth screens.
2. **Protected pages**: dashboard and any protected posts/profiles pages,
   dialogs, forms, client validation and known API error codes; localized
   dates/numbers.
3. **Cleanup**: remaining components/stories, E2E locale coverage, docs
   (`apps/web/README.md` or i18n note with how to add a key/locale).

Each phase keeps the app shippable and English unchanged.

## 8. Translation quality

Initial `es` and `uk` copy is authored in-repo with natural product tone;
native-speaker review is recommended before treating translations as final.
Brand names (`DevConnector`, `GitHub`, `Google`) stay untranslated.

## 9. Left to the builder

- Exact namespace/key naming and which literal strings become keys.
- Which existing protected pages/components are present and included per phase
  based on the current branch.
- Exact proxy matcher and locale-detection behavior details (cookie precedence
  vs `Accept-Language`) consistent with `next-intl` defaults.
- Whether `generateMetadata` copy lives under a `meta` namespace.
