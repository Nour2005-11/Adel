#!/usr/bin/env bash
# Publish the donor portal on GitHub Pages without touching main.
#
#   ./scripts/publish-portal.sh
#
# Builds `portal-pages` = main + the current portal/ directory, so the
# existing operations system stays at https://nour2005-11.github.io/adel/
# and the donor portal appears at https://nour2005-11.github.io/adel/portal/
#
# Pages must be set to: branch `portal-pages`, folder `/ (root)`.
# The branch is generated — edit portal/ on feat/donor-portal and rerun.
set -euo pipefail

cd "$(dirname "$0")/.."
src="${1:-feat/donor-portal}"
wt="$(mktemp -d)"

git fetch -q origin main
git worktree add -q -B portal-pages "$wt" origin/main
(
  cd "$wt"
  rm -rf portal
  git checkout "$src" -- portal
  git add -A portal
  git -c user.name="Manus" -c user.email="noreply@manus.ai" \
      commit -q -m "build(portal): publish the donor portal under /portal" || echo "no portal changes"
  git push -f origin portal-pages
)
git worktree remove --force "$wt"
git branch -f portal-pages origin/portal-pages
echo "Published: https://nour2005-11.github.io/Adel/portal/ (Pages rebuilds in ~1 minute)"
