# Travel Services

A Turborepo monorepo (npm workspaces) with a Next.js travel landing page.

```
apps/web       Next.js app
packages/ui    Shared shadcn/ui components and Tailwind CSS theme
```

Base TypeScript and ESLint settings are in `tsconfig.base.json` and
`eslint.config.base.mjs` at the root.

## Getting started

Requires Node.js 20.19 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run lint`, `npm run typecheck`,
`npm run format`.

## Adding a shadcn component

```bash
cd apps/web
npx shadcn@latest add dialog
```

The component lands in `packages/ui/src/components`. Import it with
`@workspace/ui/components/dialog`.
