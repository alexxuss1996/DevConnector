# DevConnector landing page

## Intent

Replace the stub at `/` (`apps/web/src/app/page.tsx`, currently "You are signed
out") with the landing page already designed in Stitch, so a signed-out visitor
sees the product pitch and one obvious way in.

Source of truth: Stitch project `DevConnector Frontend Redesign`
(`projects/4100945189857514506`), screen `DevConnector - Landing Page (Uber
Custom)` (`46e2fe0ad21747b99336f1587b201d8b`). Existing screens are used as-is;
no new Stitch screens are generated.

## Goals

- Hero: dark full-bleed band (grid texture, soft glows), headline "Connect with
  fellow developers worldwide", subhead, primary CTA, and the profile mockup
  card (avatar initials, name/role/location, stats, skill badges, activity
  sparkline).
- Three pillars: "Built for developers, by developers" with profile / posts /
  discover cards.
- Community preview: "Real questions answered by verified peers", three feature
  checks, two discussion rows.
- Closing CTA: "Ready to showcase your engineering journey?" plus the existing
  site footer.
- Responsive from the one desktop design; the separate mobile Stitch screen is
  reference only, not a second implementation.

## Non-goals

- No `/register` or `/developers` routes: they do not exist. Every sign-up /
  browse CTA points at `/login`.
- No new dependencies, fonts, or images. Avatar is initials, sparkline is inline
  SVG, grid and glows are CSS gradients.
- No dark-mode redesign. The hero band is dark in both modes, matching the
  design.

## Constraints

- Next 16 App Router, Chakra v3, tokens already ported from this Stitch design
  system in `apps/web/src/theme.ts` (primary `#005cb8`, Inter, JetBrains Mono).
- Reuse `PageShell` (header/footer, sticky chrome) and `Button`, not raw Chakra
  buttons.
- `apps/web/e2e/home.spec.ts` asserts the old "Welcome to DevConnector" heading
  and is already stale; update it to the new hero heading and CTA target.

## Approaches

1. **Port the Stitch HTML/Tailwind literally.** Pixel-faithful, but drags
   Tailwind classes and Material Symbols into a Chakra app. Rejected.
2. **Rebuild with Chakra primitives on the existing tokens.** Chosen: same
   layout and copy, native theme, dark-mode support for free outside the hero.
3. **Generate a new Stitch screen first.** Rejected by the user; the design
   exists.

## Decisions

- Content and section order come from the desktop Stitch screen.
- CTAs are session-aware, reusing the `/profiles/me` probe already used by the
  header: signed in → "Open dashboard"; signed out → "Sign in" (`/login`).
- One new component file `apps/web/src/components/landing/LandingSections.tsx`
  holding `Hero`, `Pillars`, `CommunityPreview`, `FinalCta`; `page.tsx` keeps
  the session logic and composes them inside `PageShell`.
- Header keeps `SiteHeader`'s existing session actions and color-mode toggle.

## Verification

- `pnpm --filter web check-types`, `lint`, `test`.
- Playwright `home.spec.ts` updated: hero h1 visible, primary CTA href `/login`.
- Visual check at 390px and 1440px.
