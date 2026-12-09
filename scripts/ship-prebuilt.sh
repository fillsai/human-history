#!/usr/bin/env bash
# Hard-rule ship pipeline for ONE app in the monorepo:
#   turbo checks -> local prebuild -> prebuilt deploy -> live verify -> commit -> git push.
# git push happens ONLY after the production deployment is verified. Vercel never builds from git.
#
# Usage: bun run ship <app> "commit message"
# Per-app config: apps/<app>/ship.env (PROD_URL, MARKERS) and apps/<app>/.vercel/project.json (link ids).
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

APP="${1:-}"
COMMIT_MSG="${2:-}"
if [ -z "$APP" ] || [ ! -d "apps/$APP" ]; then
  echo "Usage: bun run ship <app> \"commit message\"  (apps: $(ls apps | tr '\n' ' '))" >&2
  exit 2
fi
APP_DIR="apps/$APP"
for f in "$APP_DIR/ship.env" "$APP_DIR/.vercel/project.json"; do
  [ -f "$f" ] || { echo "Missing $f" >&2; exit 2; }
done

PROD_URL=""
MARKERS=()
# shellcheck disable=SC1090
source "$APP_DIR/ship.env"
PROD_URL="${PROD_URL_OVERRIDE:-$PROD_URL}"
PKG="$(bun -e "console.log(require('./$APP_DIR/package.json').name)")"

step() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

step "1/7 Local checks for $PKG (typecheck, lint, test)"
bunx turbo run typecheck lint test --filter="$PKG"

step "2/7 Link Vercel project for $APP and refresh settings"
mkdir -p .vercel
rm -rf .vercel/output
cp "$APP_DIR/.vercel/project.json" .vercel/project.json
vercel pull --yes --environment=production

step "3/7 Local production prebuild (vercel build --prod, Root Directory $APP_DIR)"
vercel build --prod --yes

step "4/7 Direct prebuilt deploy (vercel deploy --prebuilt --prod)"
# VERCEL_DEPLOY_FLAGS: optional extra flags, e.g. --archive=tgz when the free-tier file-upload quota is hit.
# shellcheck disable=SC2086
vercel deploy --prebuilt --prod --yes ${VERCEL_DEPLOY_FLAGS:-}

step "5/7 Verify live production ($PROD_URL)"
sleep 3
body_file="$(mktemp)"
status=$(curl -s -o "$body_file" -w '%{http_code}' -L -H 'Cache-Control: no-cache' "$PROD_URL/?v=$(date +%s)")
if [ "$status" != "200" ]; then
  echo "Live verification FAILED ($PROD_URL returned $status). Not pushing to git." >&2
  exit 1
fi
for m in "${MARKERS[@]}"; do
  if ! grep -qF -- "$m" "$body_file"; then
    echo "Live verification FAILED (marker '$m' missing). Not pushing to git." >&2
    exit 1
  fi
done
rm -f "$body_file"
echo "Live OK ($status, ${#MARKERS[@]} markers found)"

step "6/7 Commit (only this app's paths + shared monorepo files; never other agents' directories)"
cd "$ROOT"
# Other agents may be working in parallel (e.g. tools/library). Stage ONLY paths that belong to a ship:
# the app itself, shared packages/scripts/rules, and root manifests. Set SHIP_STAGED_ONLY=1 to commit
# exactly what you have already staged with `git add` and nothing else.
if [ "${SHIP_STAGED_ONLY:-0}" != "1" ]; then
  paths=()
  for p in "$APP_DIR" packages scripts .cursor AGENTS.md package.json bun.lock turbo.json .gitignore; do
    [ -e "$p" ] && paths+=("$p")
  done
  git add -A -- "${paths[@]}"
fi
if git diff --cached --quiet; then
  echo "Nothing to commit."
else
  git commit -m "${COMMIT_MSG:-chore($APP): ship verified production deployment}"
fi

step "7/7 Push to git (only after verified deploy)"
BRANCH="$(git rev-parse --abbrev-ref HEAD)"
# Another agent may have pushed meanwhile: rebase our commit on top before pushing.
git pull --rebase --autostash origin "$BRANCH" || { echo "Rebase failed; resolve it, then run: git push origin HEAD" >&2; exit 1; }
git push origin HEAD

printf '\n\033[1;32mShipped %s: %s\033[0m\n' "$APP" "$PROD_URL"
