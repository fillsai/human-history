#!/usr/bin/env bash
# Hard-rule ship pipeline: local checks -> local prebuild -> prebuilt deploy -> live verify -> git push.
# git push happens ONLY after the production deployment is verified. Vercel never builds from git.
set -euo pipefail

cd "$(dirname "$0")/.."

PROD_URL="${PROD_URL:-https://human-history-rho.vercel.app}"
COMMIT_MSG="${1:-}"

step() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

step "1/6 Local checks (typecheck, lint, unit tests)"
bunx tsc --noEmit
bun run lint
bun run test

step "2/6 Local production prebuild (vercel build --prod)"
bun run vercel:prebuild

step "3/6 Direct prebuilt deploy (vercel deploy --prebuilt --prod)"
bun run vercel:deploy

step "4/6 Verify live production"
status=$(curl -s -o /dev/null -w '%{http_code}' -L "$PROD_URL/")
if [ "$status" != "200" ]; then
  echo "Live verification FAILED ($PROD_URL returned $status). Not pushing to git." >&2
  exit 1
fi
body=$(curl -s -L "$PROD_URL/")
if ! grep -q "Timeline of Humanity" <<<"$body"; then
  echo "Live verification FAILED (expected content missing). Not pushing to git." >&2
  exit 1
fi
echo "Live OK ($status)"

step "5/6 Commit"
git add -A
if git diff --cached --quiet; then
  echo "Nothing to commit."
else
  git commit -m "${COMMIT_MSG:-chore: ship verified production deployment}"
fi

step "6/6 Push to git (only after verified deploy)"
git push origin HEAD

printf '\n\033[1;32mShipped: %s\033[0m\n' "$PROD_URL"
