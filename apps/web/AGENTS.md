<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Frontend code rules

Applies to work under `apps/web`.

- Keep changes scoped to the request. Touch only the feature files and tests the task needs; leave unrelated code, dependencies, styles, and `components/ui` primitives alone.
- Organize feature UI in `src/components/<feature>/`. Keep route files thin: wiring, Suspense boundaries, and redirects; put forms/screens in feature components.
- One exported component per file. Tiny private helpers used only by that component may stay in the same file.
- Extract constants and data arrays when reused or when they clutter a component. Keep one-off values local.
- Put shared cross-feature helpers in `src/lib/`; put feature-only helpers beside the feature. Use `@/` imports across folders and relative imports within a feature folder.
- Reuse existing `components/ui` primitives, hooks, query helpers, and i18n patterns. Add an abstraction or dependency only when the task requires it.
- During refactors, preserve DOM structure, props, styling, copy, and behavior. Make design changes only when requested.
- Route new user-facing copy through `next-intl` messages and keep `messages/en.json`, `es.json`, and `uk.json` in sync.
- Verify with the smallest useful checks: `pnpm --filter web check-types`, `pnpm --filter web lint`, and targeted Vitest files; run the full web test suite for structural or shared changes. Skip build and E2E unless runtime behavior changes or the request asks.