# MountainWings

Website for [MountainWings](https://mountainwings.com/), a free daily e-mail that makes you laugh, think and feel good.

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19, file-based routing, SSR)
- TypeScript
- Tailwind CSS v4 + shadcn/ui components
- Vite 8 + Nitro for server builds

## Development

Requires [Bun](https://bun.sh) (or Node.js 22+ with npm).

```sh
bun install
bun run dev        # http://localhost:8080
```

## Scripts

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `bun run dev`     | Start the dev server            |
| `bun run build`   | Production build into `.output` |
| `bun run preview` | Preview the production build    |
| `bun run lint`    | Lint with ESLint                |
| `bun run test`    | Run tests with Vitest           |

## Deployment

The build uses Nitro, which detects Vercel, Netlify and Cloudflare automatically. On any other host,
set `NITRO_PRESET` (for example `node-server`) before building.

## Project structure

```
src/
  routes/        file-based routes (__root.tsx is the app shell, index.tsx is the homepage)
  components/    site components; ui/ holds shadcn/ui primitives
  lib/           utilities and server error handling
  styles.css     Tailwind theme and design tokens
public/          static files served as-is
```
