#!/usr/bin/env bash
set -euo pipefail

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

if ! grep -q "backend/vendor/" .gitignore; then
  echo "Missing .gitignore entry: backend/vendor/"
  missing=1
fi

if ! grep -q "frontend/node_modules/" .gitignore; then
  echo "Missing .gitignore entry: frontend/node_modules/"
  missing=1
fi

if ! grep -q "Implementation Plans" docs/README.md; then
  echo "Missing docs/README.md section: Implementation Plans"
  missing=1
fi

if [ "$missing" -ne 0 ]; then
  exit 1
fi

echo "Directory foundation verified."
