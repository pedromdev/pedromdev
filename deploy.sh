#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "==> Building static export..."
npm run build

echo "==> Preparing gh-pages worktree..."
git worktree remove --force .gh-pages 2>/dev/null || true
if git show-ref --verify --quiet refs/remotes/origin/gh-pages; then
  git worktree add .gh-pages gh-pages
else
  git worktree add --detach .gh-pages
  git -C .gh-pages checkout --orphan gh-pages
fi

echo "==> Syncing build output to gh-pages..."
rm -rf .gh-pages/*
cp -a out/. .gh-pages/

echo "==> Committing..."
git -C .gh-pages add -A
git -C .gh-pages commit -m "deploy: $(date -u +%Y-%m-%dT%H:%M:%SZ)" || {
  echo "Nada para commitar."
  git worktree remove --force .gh-pages
  exit 0
}

echo "==> Pushing..."
git -C .gh-pages push origin gh-pages

git worktree remove --force .gh-pages
echo "==> Deploy concluído."
