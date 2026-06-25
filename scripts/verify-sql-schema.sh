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

missing=0

get_alter_block() {
  local table="$1"

  awk -v table="$table" '
    $0 == "ALTER TABLE `" table "`" { in_block = 1 }
    in_block { print }
    in_block && /;$/ { exit }
  ' "$schema_file"
}

get_table_block() {
  local table="$1"

  awk -v table="$table" '
    $0 == "CREATE TABLE `" table "` (" { in_block = 1 }
    in_block { print }
    in_block && /^\) ENGINE=/ { exit }
  ' "$schema_file"
}

check_global_pattern() {
  local pattern="$1"

  if ! grep -Fq -- "$pattern" "$schema_file"; then
    echo "Missing SQL pattern: $pattern"
    missing=1
  fi
}

check_absent_global_regex() {
  local label="$1"
  local pattern="$2"

  if grep -Eq -- "$pattern" "$schema_file"; then
    echo "Unexpected SQL pattern: $label"
    missing=1
  fi
}

check_block_patterns() {
  local label="$1"
  local block="$2"
  shift 2

  if [ -z "$block" ]; then
    echo "Missing SQL block: $label"
    missing=1
    return
  fi

  local pattern
  for pattern in "$@"; do
    if ! grep -Fq -- "$pattern" <<<"$block"; then
      echo "Missing SQL pattern in $label: $pattern"
      missing=1
    fi
  done
}

required_global_patterns=(
  'ALTER TABLE `fa_user`'
  'CREATE TABLE `fa_camp_site`'
  'CREATE TABLE `fa_camp_activity`'
  'CREATE TABLE `fa_activity_apply`'
  'CREATE TABLE `fa_activity_member`'
  'CREATE TABLE `fa_activity_favorite`'
  'SELECT * FROM `fa_camp_activity` WHERE `id` = ? FOR UPDATE'
  'joined_people + people_num <= max_people'
)

for pattern in "${required_global_patterns[@]}"; do
  check_global_pattern "$pattern"
done

check_absent_global_regex "ADD avatar column variant" 'ADD[[:space:]]+(COLUMN[[:space:]]+)?(IF[[:space:]]+NOT[[:space:]]+EXISTS[[:space:]]+)?`avatar`'
check_absent_global_regex "ADD gender column variant" 'ADD[[:space:]]+(COLUMN[[:space:]]+)?(IF[[:space:]]+NOT[[:space:]]+EXISTS[[:space:]]+)?`gender`'

fa_user_alter_patterns=(
  'ADD COLUMN `openid` varchar(64) DEFAULT NULL'
  'ADD COLUMN `unionid` varchar(64) DEFAULT NULL'
  'ADD COLUMN `city` varchar(50) DEFAULT NULL'
  'ADD UNIQUE KEY `uniq_openid` (`openid`)'
)
check_block_patterns "ALTER TABLE fa_user" "$(get_alter_block "fa_user")" "${fa_user_alter_patterns[@]}"

camp_site_patterns=(
  'KEY `idx_status` (`status`)'
  'KEY `idx_location` (`latitude`,`longitude`)'
)
check_block_patterns "fa_camp_site" "$(get_table_block "fa_camp_site")" "${camp_site_patterns[@]}"

camp_activity_patterns=(
  '`max_people` int unsigned NOT NULL DEFAULT '\''1'\'''
  '`joined_people` int unsigned NOT NULL DEFAULT '\''1'\'''
  '`audit_mode` enum('\''auto'\'','\''manual'\'') NOT NULL DEFAULT '\''manual'\'''
  'KEY `idx_user_id` (`user_id`)'
  'KEY `idx_camp_site_id` (`camp_site_id`)'
  'KEY `idx_status` (`status`)'
  'KEY `idx_start_time` (`start_time`)'
  'KEY `idx_location` (`latitude`,`longitude`)'
)
check_block_patterns "fa_camp_activity" "$(get_table_block "fa_camp_activity")" "${camp_activity_patterns[@]}"

activity_apply_patterns=(
  'UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`)'
  'KEY `idx_user_id` (`user_id`)'
  'KEY `idx_status` (`status`)'
)
check_block_patterns "fa_activity_apply" "$(get_table_block "fa_activity_apply")" "${activity_apply_patterns[@]}"

activity_member_patterns=(
  'UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`)'
  'KEY `idx_user_id` (`user_id`)'
  'KEY `idx_status` (`status`)'
)
check_block_patterns "fa_activity_member" "$(get_table_block "fa_activity_member")" "${activity_member_patterns[@]}"

activity_favorite_patterns=(
  'UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`)'
  'KEY `idx_user_id` (`user_id`)'
)
check_block_patterns "fa_activity_favorite" "$(get_table_block "fa_activity_favorite")" "${activity_favorite_patterns[@]}"

if [ "$missing" -ne 0 ]; then
  exit 1
fi

echo "SQL schema baseline verified."
