#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

schema_file="backend/database/migrations/001_camping_v1.sql"

if [ ! -f "$schema_file" ]; then
  echo "Missing schema file: $schema_file"
  exit 1
fi

required_patterns=(
  'ALTER TABLE `fa_user`'
  'CREATE TABLE `fa_camp_site`'
  'CREATE TABLE `fa_camp_activity`'
  'CREATE TABLE `fa_activity_apply`'
  'CREATE TABLE `fa_activity_member`'
  'CREATE TABLE `fa_activity_favorite`'
  '`audit_mode` enum('\''auto'\'','\''manual'\'')'
  '`joined_people` int unsigned NOT NULL DEFAULT '\''1'\'''
  'UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`)'
  'KEY `idx_location` (`latitude`,`longitude`)'
  'SELECT * FROM `fa_camp_activity` WHERE `id` = ? FOR UPDATE'
)

missing=0
for pattern in "${required_patterns[@]}"; do
  if ! grep -Fq "$pattern" "$schema_file"; then
    echo "Missing SQL pattern: $pattern"
    missing=1
  fi
done

if [ "$missing" -ne 0 ]; then
  exit 1
fi

echo "SQL schema baseline verified."
