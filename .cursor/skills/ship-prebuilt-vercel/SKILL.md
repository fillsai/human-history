---
name: ship-prebuilt-vercel
description: Ship this project. Use when asked to deploy, publish, ship, or push. Enforces local prebuild, direct Vercel deploy, live verification, then git push.
---

# Ship (prebuilt-first)

Hard order, never reorder:

1. `bunx tsc --noEmit && bun run lint && bun run test`
2. `bun run vercel:prebuild`
3. `bun run vercel:deploy`
4. Verify the production URL returns 200 with expected content
5. `git commit` and `git push` (only after 4 passes)

Shortcut: `bun run ship "commit message"`.

Never push to git first. Never rely on Vercel's git integration (disabled).
