#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

required_paths=(
  "backend"
  "backend/README.md"
  "backend/.env.example"
  "backend/database"
  "backend/database/migrations"
  "backend/tests"
  "frontend"
  "frontend/README.md"
  "frontend/.env.example"
  "frontend/src"
  "frontend/tests"
  "docs/README.md"
  "docs/superpowers/plans/2026-06-24-camping-team-v1-foundation.md"
)

missing=0
for path in "${required_paths[@]}"; do
  if [ ! -e "$path" ]; then
    echo "Missing path: $path"
    missing=1
  fi
done

required_gitignore_entries=(
  ".superpowers/"
  ".worktrees/"
  "backend/vendor/"
  "backend/runtime/"
  "backend/public/uploads/"
  "backend/.env"
  "frontend/node_modules/"
  "frontend/dist/"
  "frontend/unpackage/"
  "frontend/.env.local"
  "frontend/.env"
)

for entry in "${required_gitignore_entries[@]}"; do
  if ! grep -Fxq "$entry" .gitignore; then
    echo "Missing .gitignore entry: $entry"
    missing=1
  fi
done

if ! grep -q "Implementation Plans" docs/README.md; then
  echo "Missing docs/README.md section: Implementation Plans"
  missing=1
fi

if [ "$missing" -ne 0 ]; then
  exit 1
fi

echo "Directory foundation verified."
