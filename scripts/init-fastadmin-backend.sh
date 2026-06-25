#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

fastadmin_repo="${FASTADMIN_REPO:-https://github.com/fastadminnet/fastadmin.git}"
fastadmin_ref="${FASTADMIN_REF:-1.x-dev}"
backend_dir="$repo_root/backend"

bash scripts/verify-backend-prereqs.sh

if [ -f "$backend_dir/composer.json" ]; then
  echo "FastAdmin backend already appears initialized: backend/composer.json exists."
  exit 0
fi

unexpected_entries="$(find "$backend_dir" -mindepth 1 -maxdepth 1 \
  ! -name README.md \
  ! -name INSTALL.md \
  ! -name .env.example \
  ! -name database \
  ! -name tests \
  -print)"

if [ -n "$unexpected_entries" ]; then
  echo "Refusing to initialize FastAdmin because backend/ contains unexpected entries:"
  echo "$unexpected_entries"
  exit 1
fi

tmpdir="$(mktemp -d)"
cleanup() {
  rm -rf "$tmpdir"
}
trap cleanup EXIT

git clone --depth 1 --branch "$fastadmin_ref" "$fastadmin_repo" "$tmpdir/fastadmin"

rsync -a \
  --exclude ".git" \
  --exclude "README.md" \
  "$tmpdir/fastadmin/" \
  "$backend_dir/"

if [ ! -f "$backend_dir/.env.sample" ]; then
  echo "FastAdmin .env.sample was not found after clone."
  exit 1
fi

cp "$backend_dir/.env.sample" "$backend_dir/.env"

(cd backend && composer install)

echo "FastAdmin backend initialized in backend/."
