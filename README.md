# BuyOrBYE Monorepo

BuyOrBYE is a multi-affiliate product review platform that mirrors the UX behaviour of adidas.co.in while maintaining an original brand and content system.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API routes (server actions ready), Prisma ORM, PostgreSQL, Redis, AWS S3
- **Search**: MeiliSearch (with local mock fallback)
- **Auth**: NextAuth.js v5 with Google OAuth + Prisma adapter
- **Tooling**: TurboRepo, Jest, ESLint, Prettier, GitHub Actions CI

## Project Structure

- `apps/web`: Main BuyOrBYE storefront + APIs
- `apps/docs`: Storybook-style documentation playground (placeholder)
- `packages/database`: Prisma schema and shared database client
- `packages/ui`: Shared component primitives
- `packages/eslint-config` & `packages/typescript-config`: Centralised config packages

## Getting Started

```bash
npm install
npm run dev -- --filter=web
```

Create an `.env` file at the repo root (or export variables in your shell):

```
DATABASE_URL=postgresql://user:password@localhost:5432/buyorbye
DIRECT_DATABASE_URL=postgresql://user:password@localhost:5432/buyorbye_shadow
REDIS_URL=redis://localhost:6379
NEXTAUTH_SECRET=replace-with-strong-secret
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
S3_ACCESS_KEY_ID=your-access-key
S3_SECRET_ACCESS_KEY=your-secret-key
S3_BUCKET=buyorbye-uploads
S3_REGION=us-east-1
MEILISEARCH_HOST=http://localhost:7700
MEILISEARCH_API_KEY=masterKey
NEXT_PUBLIC_MEILISEARCH_HOST=http://localhost:7700
NEXT_PUBLIC_MEILISEARCH_SEARCH_ONLY_KEY=masterKey
APP_BASE_URL=http://localhost:3000
```

To run Prisma migrations:

```bash
npm run prisma:migrate --workspace packages/database
```

## Available Commands

- `npm run dev` – Run all apps in dev mode via Turborepo
- `npm run dev -- --filter=web` – Run only the storefront
- `npm run lint` – ESLint for every workspace
- `npm run test --workspace apps/web` – Jest tests for the storefront
- `npm run build` – Production build for all apps/packages

## CI/CD

`.github/workflows/ci.yml` executes lint, typecheck, tests, and build on every push/PR. Configure `TURBO_TOKEN`/`TURBO_TEAM` secrets to enable remote caching.

## Sprint Progress

- **Sprint 0**: Monorepo scaffold, shared Prisma client, env tooling, Redis/S3 helpers, CI pipeline, Google OAuth integration skeleton.
- **Sprint 1**: Global navigation suite with sticky header, mega-menu, responsive search autocomplete, hero carousel, mobile drawer, and bespoke BuyOrBYE branding.

## Next Steps

- Implement PLP/PDP experiences with dynamic data from Prisma
- Wire MeiliSearch to real product indices
- Build user dashboard, admin CMS, and review workflows
- Add Cypress E2E coverage and deployment manifests (Vercel + Render/AWS)
