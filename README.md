# Single Vendor Ecom — Frontend

Frontend for a single-vendor e-commerce platform, built with Next.js (App Router), shadcn/ui, and Tailwind CSS.

## Tech stack

- **Framework:** [Next.js](https://nextjs.org) 16 (App Router, Turbopack in dev)
- **UI:** [shadcn/ui](https://ui.shadcn.com) components on top of [Radix UI](https://www.radix-ui.com), styled with [Tailwind CSS](https://tailwindcss.com) v4
- **Auth:** [NextAuth](https://next-auth.js.org) v4, credentials provider, JWT sessions
- **Validation:** [Zod](https://zod.dev)
- **Language:** TypeScript

## Getting started

Install dependencies and start the dev server:

```bash
pnpm install
pnpm dev --port 3001
```

The app runs at [http://localhost:3001](http://localhost:3001).

### Local Docker setup (Linux)

Set `PORT=3002` and `APP_URL=http://localhost:3002` in the backend's `.env`.
Create this frontend's `.env.local` from `.env.example` and set the auth secrets.
From this frontend directory, start both projects:

```bash
docker compose --project-directory ../single-vendor-ecommerce-api up -d --build
docker compose up -d --build
```

The storefront is at `http://localhost:3001`, the API is at
`http://localhost:3002/api/v1`, and Swagger is at
`http://localhost:3002/api/docs`. PostgreSQL and Redis keep their existing
host ports, `5433` and `6380`.

The local frontend runs Next.js in development mode. Its container uses Linux host networking so server
requests and uploaded image URLs can reach the API at `localhost:3002`.
Source changes require rebuilding the frontend image.

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `AUTH_SECRET` / `NEXTAUTH_SECRET` | Secret used to sign NextAuth session tokens |
| `NEXT_PUBLIC_API_URL` / `API_URL` | Base URL of the backend API consumed by `lib/api.ts` |

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the dev server with Turbopack |
| `pnpm build` | Build for production |
| `pnpm start` | Start the production server (after `build`) |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format the codebase with Prettier |
| `pnpm typecheck` | Run TypeScript in no-emit mode |

## Project structure

```
app/
  (auth)/          Public auth pages — login, register, verify-email, forgot-password
  (protected)/     Routes that require a signed-in session (e.g. dashboard)
  (admin)/         Routes that require the "admin" role
  layout.tsx       Root layout: fonts, theme provider, global metadata
  global-error.tsx Top-level error boundary
actions/           Server actions (e.g. auth.actions.ts)
auth.ts            NextAuth configuration (credentials provider, JWT/session callbacks)
auth.config.ts     Shared auth route config (public routes, admin routes, sign-in page)
components/
  ui/              shadcn/ui primitives
  theme-provider.tsx
lib/
  api.ts           Fetch wrapper for calling the backend API
  validators.ts    Zod schemas
  utils.ts         Shared utilities (e.g. `cn`)
types/             Ambient/type augmentation (e.g. next-auth.d.ts)
```

## Authentication

Auth is handled by NextAuth's credentials provider (`auth.ts`), which calls the backend's `/auth/login` endpoint via `lib/api.ts` and issues a JWT session containing the user's id, role (`user` | `admin`), and verification status. Route access rules live in `auth.config.ts`:

- Routes under `(protected)` require a session.
- Routes under `(admin)` additionally require `role === "admin"`.
- `isPublicRoute` / `isAdminRoute` helpers in `auth.config.ts` centralize this logic for reuse (e.g. in middleware).

## Adding shadcn/ui components

```bash
npx shadcn@latest add <component>
```

Generated components are placed in `components/ui` and can be imported as:

```tsx
import { Button } from "@/components/ui/button";
```

## Production deployment

The Dockerfile has separate `development`, `build` and `runtime` targets.
Production builds explicitly use `NODE_ENV=production` and Next.js standalone
output, copying only the server, static assets and public files into the final
image. Production builds have been verified with the current pinned Next.js
version; do not set `NODE_ENV=development` when building.

For a complete server deployment, keep this repository beside
`single-vendor-ecommerce-api` and run its `deploy.sh`. The backend's
`deploy/README.md` covers first deployment, IP/domain configuration, HTTPS,
updates, backups and creating the first admin.

`NEXT_PUBLIC_API_URL` is the browser-visible media API origin passed at image
build time. `API_URL` is the private backend address read at runtime. Secrets
are provided only at runtime. Store data and branding are rendered at request
time, so the API does not have to be running while building the image.
