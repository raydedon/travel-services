# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

npm workspaces with Turborepo. Run from the root; see `README.md` for first-time setup.

```bash
npm run dev          # web app on http://localhost:3000
npm run build
npm run lint
npm run typecheck    # in web, runs `next typegen` before `tsc`
npm run format       # Prettier, including Tailwind class sorting

npx turbo run lint --filter=web                      # one workspace (web or @workspace/ui)
cd apps/web && npx eslint components/hero.tsx        # one file
```

No test runner is set up yet.

## Architecture

`apps/web` (Next.js App Router) is the only app. `packages/ui` (`@workspace/ui`) is the only shared package.

**The UI package is consumed as source.** It has no build step: `next.config.ts` lists it in `transpilePackages`, and its `exports` map points straight at `.ts`/`.tsx` files. A new kind of subpath needs an `exports` entry.

**Styling lives in the UI package.** `packages/ui/src/styles/globals.css` holds the Tailwind v4 setup and theme tokens (there is no `tailwind.config`), and its `@source` globs are what make classes used in `apps/*` get generated. The app imports it once in `app/layout.tsx`; its PostCSS config re-exports the package's.

**shadcn/ui** components use Base UI primitives and import `cn` from the `cn` package. Add them from `apps/web` (`npx shadcn@latest add <name>`) so they land in `packages/ui/src/components`. The two `components.json` files must keep the same `style`, `iconLibrary` and `baseColor`.

**Pages** are prerendered: `app/page.tsx` (landing) and `app/trips/[slug]/page.tsx` (one per itinerary). Only filtering, the header menu, share, print, the day view and the enquiry form are client components. The enquiry form has no backend.

**Itinerary content** comes from `apps/web/lib/itineraries`. Pages import only from its `index.ts`, which validates records against the zod schema in `schema.ts` and returns published ones. `seed.ts` holds dummy data until a CMS replaces it; remote CMS images will need `images.remotePatterns` in `next.config.ts`. Client components import from `schema.ts`, not `index.ts`, to keep the seed out of the bundle.

Query parameters preselect state: `?type=<traveller type>` filters the destinations, `?trip=<slug>` fills the enquiry form. Contact details are placeholders in `lib/site.ts`; photos (Pixabay) are in `public/photos`.

## Config conventions

- Do not create separate ESLint or TypeScript config packages. Shared settings are in `tsconfig.base.json` and `eslint.config.base.mjs` at the root, and each workspace extends them.
- Lint tooling is installed in the root `package.json`, not per workspace.
- TypeScript is held at `~5.9` because `typescript-eslint` does not support 6.1 or later.
- The `turbo/no-undeclared-env-vars` lint rule is on, so declare new environment variables in `turbo.json`.
