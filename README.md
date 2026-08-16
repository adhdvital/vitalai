# vitalai

A focus companion for ADHD brains. Describe the task you're avoiding and your
current energy level, and vitalai builds a calm, timed focus session (focus /
break intervals, concrete micro-steps, and a tip) you can actually start.

Built with [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript,
and Tailwind CSS v4.

## Getting started

Requirements: Node.js 22+ and [pnpm](https://pnpm.io) 10+.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the dev server on port 3000    |
| `pnpm build`     | Production build                     |
| `pnpm start`     | Serve the production build           |
| `pnpm lint`      | Run ESLint                           |
| `pnpm typecheck` | Type-check with `tsc --noEmit`       |

## How it works

- `src/lib/coach.ts` — pure session-planning logic (energy → focus/break
  intervals, round count, micro-steps, and a deterministic tip).
- `src/app/api/coach/route.ts` — Route Handler exposing the coach. `POST` with
  `{ task, energy, availableMinutes }` returns a `FocusSession`; `GET` returns a
  sensible default.
- `src/app/page.tsx` — the interactive UI that calls the API.

Example:

```bash
curl -s http://localhost:3000/api/coach \
  -H 'Content-Type: application/json' \
  -d '{"task":"Write the quarterly report","energy":"high","availableMinutes":90}'
```
