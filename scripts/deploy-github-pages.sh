#!/usr/bin/env bash
# Deploy this workshop portfolio to FardinSafi/personal-portfolio on GitHub Pages.
# Requires: GITHUB_TOKEN or GH_TOKEN with Contents + Pages write on that repo.
set -euo pipefail

REPO="${GITHUB_REPO:-FardinSafi/personal-portfolio}"
BRANCH="${DEPLOY_BRANCH:-main}"
TOKEN="${GITHUB_TOKEN:-${GH_TOKEN:-}}"

if [[ -z "$TOKEN" ]]; then
  echo "Missing GITHUB_TOKEN / GH_TOKEN. Create a fine-grained PAT with Contents+Pages write on $REPO."
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Building"
npm ci
npm run build
touch dist/.nojekyll

WORKDIR="$(mktemp -d)"
cleanup() { rm -rf "$WORKDIR"; }
trap cleanup EXIT

echo "==> Cloning $REPO"
git clone --depth 1 "https://x-access-token:${TOKEN}@github.com/${REPO}.git" "$WORKDIR/repo"
cd "$WORKDIR/repo"

# Prefer keeping repo public for free GitHub Pages (private Pages needs Pro).
VISIBILITY="$(curl -sS -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${REPO}" | python3 -c 'import sys,json; print(json.load(sys.stdin).get("visibility","public"))')"
echo "Repo visibility: $VISIBILITY"
if [[ "$VISIBILITY" == "private" ]]; then
  echo "Attempting Pages on private repo (requires GitHub Pro)..."
fi

echo "==> Replacing site with built workshop (source + Pages-ready dist on main)"
# Keep a clean tree: publish the Vite project AND ensure Pages can serve.
# Strategy: push full source; Actions workflow builds & deploys.
rm -rf ./* ./.[!.]* 2>/dev/null || true
# Copy project files from ROOT excluding node_modules/dist/.git
rsync -a --exclude node_modules --exclude dist --exclude .git "$ROOT/" "$WORKDIR/repo/"

git checkout -B "$BRANCH"
git add -A
git -c user.name="Cursor Agent" -c user.email="cursoragent@cursor.com" commit -m "Replace portfolio with SAFI Workshop SPA

Interactive workbench portfolio (Vite + React) replacing the old
single-file site. GitHub Actions deploys dist to Pages." || {
  echo "No changes to commit"
}

git push -u "https://x-access-token:${TOKEN}@github.com/${REPO}.git" "$BRANCH" --force

echo "==> Ensuring GitHub Pages is configured (Actions source)"
# Enable pages to deploy from GitHub Actions
curl -sS -X POST \
  -H "Authorization: Bearer $TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${REPO}/pages" \
  -d '{"build_type":"workflow"}' >/tmp/pages-create.json 2>/dev/null || true

curl -sS -X PUT \
  -H "Authorization: Bearer $TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${REPO}/pages" \
  -d '{"build_type":"workflow","source":{"branch":"main","path":"/"}}' >/tmp/pages-update.json || true

echo "==> Triggering workflow (if present)"
gh api -X POST "repos/${REPO}/actions/workflows/deploy.yml/dispatches" -f ref="$BRANCH" 2>/dev/null || true

echo "Done. Site should update at: https://fardinsafi.github.io/personal-portfolio/"
echo "Check Actions: https://github.com/${REPO}/actions"
