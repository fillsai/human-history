<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Monorepo layout

bun workspaces + Turborepo. `apps/*` are deployable apps (each its own Vercel project, Root Directory `apps/<app>`), `packages/*` are shared (`@human-history/config` tsconfig/eslint base, `@human-history/ui` shared helpers). `apps/home` is the history site (Next.js 16 static export). Next.js is installed in the root `node_modules` (hoisted), so read docs at `node_modules/next/dist/docs/` from the repo root.

Commands (from repo root): `bun run build|lint|test|typecheck` (all apps via turbo), add `-- --filter=@human-history/home` for one app. E2E: `bun run test:e2e -- --filter=@human-history/home`. App-specific scripts (e.g. `fetch:media`) run from `apps/<app>`.

## HARD RULE: prebuilt-first deploys

Vercel git deployments are disabled (per app `vercel.json`). Always: turbo checks -> `vercel build --prod` -> `vercel deploy --prebuilt --prod` -> verify live URL (HTTP 200 + content markers from `apps/<app>/ship.env`) -> only then `git commit` + `git push`. Never push to git before a verified deployment. Use `bun run ship <app> "message"` (e.g. `bun run ship home "feat: ..."`) to do it atomically.
