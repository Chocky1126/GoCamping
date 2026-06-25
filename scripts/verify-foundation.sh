#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

bash scripts/verify-directories.sh
bash scripts/verify-sql-schema.sh

echo "Foundation verification passed."
