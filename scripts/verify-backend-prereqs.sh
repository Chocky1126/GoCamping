#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

missing=0

require_command() {
  local command_name="$1"

  if ! command -v "$command_name" >/dev/null 2>&1; then
    echo "Missing command: $command_name"
    missing=1
  fi
}

require_command php
require_command composer
require_command git

if command -v php >/dev/null 2>&1; then
  if ! php -r 'exit(version_compare(PHP_VERSION, "7.4.0", ">=") ? 0 : 1);'; then
    echo "PHP version must be >= 7.4.0"
    missing=1
  fi

  for extension in json curl pdo bcmath; do
    if ! php -m | grep -Eiq "^${extension}$"; then
      echo "Missing PHP extension: $extension"
      missing=1
    fi
  done
fi

if [ "$missing" -ne 0 ]; then
  echo "Backend prerequisites missing."
  exit 1
fi

echo "Backend prerequisites verified."
