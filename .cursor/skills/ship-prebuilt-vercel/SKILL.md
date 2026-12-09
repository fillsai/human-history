---
name: ship-prebuilt-vercel
description: Ship an app in this monorepo. Use when asked to deploy, publish, ship, or push. Enforces turbo checks, local prebuild, direct Vercel deploy, live verification, then git push.
---

# Ship (prebuilt-first, monorepo)

Apps live in `apps/<app>` (e.g. `home`), each a separate Vercel project with Root Directory `apps/<app>`.

Hard order, never reorder:

1. `bunx turbo run typecheck lint test --filter=<pkg>` (pkg is the app's package name, e.g. `@human-history/home`)
2. Link the app's Vercel project (`apps/<app>/.vercel/project.json` -> `.vercel/project.json`), `vercel pull --yes --environment=production`
3. `vercel build --prod --yes`
4. `vercel deploy --prebuilt --prod --yes`
5. Verify the production URL returns 200 and all markers from `apps/<app>/ship.env`
6. `git commit` and `git push` (only after 5 passes)

Shortcut (does all of it): `bun run ship <app> "commit message"`.

New app checklist: create the Vercel project, set Root Directory `apps/<app>`, add `apps/<app>/.vercel/project.json` (`projectId`, `orgId`), `apps/<app>/ship.env` (`PROD_URL`, `MARKERS`), `apps/<app>/vercel.json` with `git.deploymentEnabled: false`.

Never push to git first. Never rely on Vercel's git integration (disabled).
