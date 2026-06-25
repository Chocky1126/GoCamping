# Camping Team V1 Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create the V1.0 project foundation for the camping team miniapp, including monorepo directories, environment examples, verification scripts, and the first MySQL schema migration.

**Architecture:** The empty repository becomes a two-app workspace with `backend/` for FastAdmin/ThinkPHP and `frontend/` for Uni-app. Documentation remains under `docs/`, while executable verification scripts live under `scripts/` so every foundation task can be checked before later backend and frontend implementation begins.

**Tech Stack:** Shell verification scripts, MySQL SQL, FastAdmin/ThinkPHP target backend, Uni-app + Vue3 + Pinia + Wot Design Uni target frontend.

---

## Scope Check

The approved V1.0 spec contains several independent subsystems: backend API, backend admin CRUD, frontend miniapp pages, database schema, and deployment/testing. This plan implements the first foundation slice only. It produces a testable repository baseline that later plans can build on.

Recommended plan set:

1. Foundation and database schema: this plan.
2. Backend auth, common response format, activity and camp read APIs.
3. Backend activity creation, admin audit, apply/team transaction flows.
4. Uni-app frontend shell, login, activity, team, and camp pages.
5. End-to-end QA, deployment hardening, and production launch checklist.

## File Structure

Create or modify these files:

- Modify: `.gitignore` to ignore backend and frontend generated dependencies.
- Create: `scripts/verify-directories.sh` to verify the foundation folder layout.
- Create: `scripts/verify-sql-schema.sh` to verify the migration file contains the required tables, indexes, and transaction notes.
- Create: `backend/README.md` to define backend ownership and expected FastAdmin setup.
- Create: `backend/.env.example` to document backend environment variables.
- Create: `backend/database/migrations/001_camping_v1.sql` to define the V1.0 schema.
- Create: `backend/tests/.gitkeep` so backend tests have a stable home.
- Create: `frontend/README.md` to define frontend ownership and expected Uni-app setup.
- Create: `frontend/.env.example` to document frontend environment variables.
- Create: `frontend/src/.gitkeep` so frontend source has a stable home before scaffolding.
- Create: `frontend/tests/.gitkeep` so frontend tests have a stable home.
- Modify: `docs/README.md` to link this implementation plan.

## Task 1: Workspace Foundation

**Files:**

- Modify: `.gitignore`
- Create: `scripts/verify-directories.sh`
- Create: `backend/README.md`
- Create: `backend/.env.example`
- Create: `backend/database/migrations/.gitkeep`
- Create: `backend/tests/.gitkeep`
- Create: `frontend/README.md`
- Create: `frontend/.env.example`
- Create: `frontend/src/.gitkeep`
- Create: `frontend/tests/.gitkeep`
- Modify: `docs/README.md`

- [ ] **Step 1: Write the failing directory verification script**

Create `scripts/verify-directories.sh`:

```bash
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
```

- [ ] **Step 2: Run the script to verify it fails before the foundation exists**

Run:

```bash
bash scripts/verify-directories.sh
```

Expected output includes at least:

```text
Missing path: backend
Missing path: frontend
```

Expected exit code: `1`.

- [ ] **Step 3: Create the foundation files**

Update `.gitignore` so it contains:

```gitignore
.superpowers/

backend/vendor/
backend/runtime/
backend/public/uploads/
backend/.env

frontend/node_modules/
frontend/dist/
frontend/unpackage/
frontend/.env.local
```

Create `backend/README.md`:

```markdown
# Backend

This directory is reserved for the FastAdmin / ThinkPHP backend.

## Responsibilities

- API controllers under the FastAdmin `api` module.
- Admin CRUD and audit actions under the FastAdmin `admin` module.
- MySQL migrations and seed data under `backend/database/`.
- Backend tests under `backend/tests/`.

## V1.0 Modules

- User login and profile API.
- Activity list, detail, create, update, cancel, favorite API.
- Activity apply and cancel apply API.
- Team apply audit and member management API.
- Camp list and detail API.
- FastAdmin admin CRUD for activities, applies, members, camps, and users.

## Local Setup Notes

Install FastAdmin in this directory before implementing backend tasks. Keep generated framework files inside `backend/` so the repository remains a two-app workspace.
```

Create `backend/.env.example`:

```dotenv
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=camping_team
DB_USERNAME=root
DB_PASSWORD=
DB_PREFIX=fa_

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=

WECHAT_MINIAPP_APPID=
WECHAT_MINIAPP_SECRET=

TOKEN_SECRET=replace-with-local-development-secret
TOKEN_TTL=604800

UPLOAD_DISK=local
UPLOAD_URL=http://localhost:8000/uploads
```

Create `frontend/README.md`:

```markdown
# Frontend

This directory is reserved for the Uni-app + Vue3 miniapp frontend.

## Responsibilities

- Pages under `frontend/src/pages/` after Uni-app scaffolding.
- API clients under `frontend/src/api/`.
- Pinia stores under `frontend/src/stores/`.
- Shared request and auth utilities under `frontend/src/utils/`.
- Frontend tests under `frontend/tests/`.

## V1.0 Modules

- Login and user profile.
- Activity list, detail, create, apply, and team management pages.
- Camp list and detail pages.
- Shared request wrapper with token injection.
- Wot Design Uni component setup.

## Local Setup Notes

Initialize Uni-app with Vue3 in this directory before implementing frontend tasks. Use Wot Design Uni for V1.0 components.
```

Create `frontend/.env.example`:

```dotenv
VITE_API_BASE_URL=http://localhost:8000/api
VITE_LOGIN_MODE=mock
VITE_WECHAT_APPID=
```

Create empty keep files:

```text
backend/database/migrations/.gitkeep
backend/tests/.gitkeep
frontend/src/.gitkeep
frontend/tests/.gitkeep
```

Append this section to `docs/README.md`:

```markdown
## Implementation Plans

- `superpowers/plans/2026-06-24-camping-team-v1-foundation.md`：项目基础目录、环境示例、验证脚本和 V1.0 数据库 SQL 基线。
```

- [ ] **Step 4: Run the directory verification script**

Run:

```bash
bash scripts/verify-directories.sh
```

Expected output:

```text
Directory foundation verified.
```

Expected exit code: `0`.

- [ ] **Step 5: Commit the workspace foundation**

Run:

```bash
git status --short
git add .gitignore scripts/verify-directories.sh backend frontend docs/README.md
git commit -m "chore: add project foundation"
```

Expected result: a commit containing the foundation directories, environment examples, gitignore updates, verification script, and docs index update.

## Task 2: V1.0 SQL Schema Baseline

**Files:**

- Create: `scripts/verify-sql-schema.sh`
- Create: `backend/database/migrations/001_camping_v1.sql`
- Delete: `backend/database/migrations/.gitkeep`

- [ ] **Step 1: Write the failing SQL schema verification script**

Create `scripts/verify-sql-schema.sh`:

```bash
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
```

- [ ] **Step 2: Run the script to verify it fails before the schema exists**

Run:

```bash
bash scripts/verify-sql-schema.sh
```

Expected output:

```text
Missing schema file: backend/database/migrations/001_camping_v1.sql
```

Expected exit code: `1`.

- [ ] **Step 3: Create the SQL migration**

Create `backend/database/migrations/001_camping_v1.sql`:

```sql
-- Camping Team Miniapp V1.0 schema
-- This migration assumes the FastAdmin default fa_user table already exists.

-- FastAdmin already provides avatar and gender; this migration only adds miniapp-specific gaps.
ALTER TABLE `fa_user`
  ADD COLUMN `openid` varchar(64) DEFAULT NULL COMMENT '微信小程序openid',
  ADD COLUMN `unionid` varchar(64) DEFAULT NULL COMMENT '微信unionid',
  ADD COLUMN `city` varchar(50) DEFAULT NULL COMMENT '城市',
  ADD UNIQUE KEY `uniq_openid` (`openid`);

CREATE TABLE `fa_camp_site` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL COMMENT '营地名称',
  `cover_image` varchar(255) DEFAULT NULL COMMENT '封面图',
  `images` text COMMENT '图片集,逗号分隔或JSON',
  `address` varchar(255) DEFAULT NULL COMMENT '地址',
  `latitude` decimal(10,6) DEFAULT NULL COMMENT '纬度',
  `longitude` decimal(10,6) DEFAULT NULL COMMENT '经度',
  `camp_type` varchar(50) DEFAULT NULL COMMENT '营地类型',
  `facilities` varchar(500) DEFAULT NULL COMMENT '配套设施',
  `parking_info` varchar(255) DEFAULT NULL COMMENT '停车信息',
  `price_desc` varchar(255) DEFAULT NULL COMMENT '收费说明',
  `open_time` varchar(100) DEFAULT NULL COMMENT '开放时间',
  `phone` varchar(30) DEFAULT NULL COMMENT '联系电话',
  `score` decimal(3,1) DEFAULT '5.0' COMMENT '评分',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态:0禁用,1启用',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  `deletetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_location` (`latitude`,`longitude`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='露营营地表';

CREATE TABLE `fa_camp_activity` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int unsigned NOT NULL COMMENT '发起人ID',
  `title` varchar(100) NOT NULL COMMENT '活动标题',
  `cover_image` varchar(255) DEFAULT NULL COMMENT '封面图',
  `content` text COMMENT '活动详情',
  `camp_site_id` int unsigned DEFAULT NULL COMMENT '营地ID',
  `address` varchar(255) DEFAULT NULL COMMENT '活动地址',
  `meeting_place` varchar(255) DEFAULT NULL COMMENT '集合地点',
  `latitude` decimal(10,6) DEFAULT NULL COMMENT '纬度',
  `longitude` decimal(10,6) DEFAULT NULL COMMENT '经度',
  `start_time` int unsigned NOT NULL COMMENT '开始时间',
  `end_time` int unsigned NOT NULL COMMENT '结束时间',
  `apply_deadline` int unsigned DEFAULT NULL COMMENT '报名截止时间',
  `max_people` int unsigned NOT NULL DEFAULT '1' COMMENT '人数上限,含队长',
  `joined_people` int unsigned NOT NULL DEFAULT '1' COMMENT '已通过人数,含队长',
  `fee` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '费用',
  `difficulty` tinyint unsigned DEFAULT '1' COMMENT '难度等级:1-5',
  `suitable_people` varchar(255) DEFAULT NULL COMMENT '适合人群',
  `equipment` text COMMENT '装备要求',
  `audit_mode` enum('auto','manual') NOT NULL DEFAULT 'manual' COMMENT '报名审核模式',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态:0待审核,1报名中,2已满员,3已结束,4已取消,5拒绝',
  `audit_remark` varchar(255) DEFAULT NULL COMMENT '后台审核备注',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  `deletetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_camp_site_id` (`camp_site_id`),
  KEY `idx_status` (`status`),
  KEY `idx_start_time` (`start_time`),
  KEY `idx_location` (`latitude`,`longitude`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='露营活动表';

CREATE TABLE `fa_activity_apply` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `activity_id` int unsigned NOT NULL COMMENT '活动ID',
  `user_id` int unsigned NOT NULL COMMENT '报名用户ID',
  `people_num` int unsigned NOT NULL DEFAULT '1' COMMENT '报名人数',
  `contact_name` varchar(50) DEFAULT NULL COMMENT '联系人',
  `contact_mobile` varchar(20) DEFAULT NULL COMMENT '联系电话',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态:0待审核,1已通过,2已拒绝,3已取消',
  `audit_user_id` int unsigned DEFAULT NULL COMMENT '审核人ID',
  `audit_remark` varchar(255) DEFAULT NULL COMMENT '审核备注',
  `audit_time` int unsigned DEFAULT NULL COMMENT '审核时间',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='活动报名表';

CREATE TABLE `fa_activity_member` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `activity_id` int unsigned NOT NULL COMMENT '活动ID',
  `user_id` int unsigned NOT NULL COMMENT '成员用户ID',
  `apply_id` int unsigned DEFAULT NULL COMMENT '来源报名ID',
  `people_num` int unsigned NOT NULL DEFAULT '1' COMMENT '占用人数',
  `role` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '角色:0成员,1队长',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态:1有效,2退出,3移除',
  `join_time` int unsigned DEFAULT NULL COMMENT '加入时间',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='活动成员表';

CREATE TABLE `fa_activity_favorite` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `activity_id` int unsigned NOT NULL COMMENT '活动ID',
  `user_id` int unsigned NOT NULL COMMENT '用户ID',
  `createtime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='活动收藏表';

-- Transaction rule for apply and approval flows:
-- SELECT * FROM `fa_camp_activity` WHERE `id` = ? FOR UPDATE;
-- Then verify activity status, apply deadline, duplicate apply/member records,
-- and joined_people + people_num <= max_people before writing apply/member rows.
```

Remove `backend/database/migrations/.gitkeep` after the SQL file exists.

- [ ] **Step 4: Run the SQL schema verification script**

Run:

```bash
bash scripts/verify-sql-schema.sh
```

Expected output:

```text
SQL schema baseline verified.
```

Expected exit code: `0`.

- [ ] **Step 5: Commit the SQL schema baseline**

Run:

```bash
git status --short
git rm backend/database/migrations/.gitkeep
git add scripts/verify-sql-schema.sh backend/database/migrations/001_camping_v1.sql
git commit -m "feat: add camping v1 database schema"
```

Expected result: a commit containing `scripts/verify-sql-schema.sh` and `backend/database/migrations/001_camping_v1.sql`, with the migrations `.gitkeep` removed.

## Task 3: Foundation Verification Runbook

**Files:**

- Create: `scripts/verify-foundation.sh`
- Modify: `docs/部署说明.md`

- [ ] **Step 1: Write the combined foundation verification script**

Create `scripts/verify-foundation.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

bash scripts/verify-directories.sh
bash scripts/verify-sql-schema.sh

echo "Foundation verification passed."
```

- [ ] **Step 2: Run the combined verification script**

Run:

```bash
bash scripts/verify-foundation.sh
```

Expected output:

```text
Directory foundation verified.
SQL schema baseline verified.
Foundation verification passed.
```

Expected exit code: `0`.

- [ ] **Step 3: Document the verification command**

Add this section to `docs/部署说明.md` after `## 本地开发环境`:

````markdown
## 基础结构验证

在进入 FastAdmin 或 Uni-app 初始化前，先运行：

```bash
bash scripts/verify-foundation.sh
```

期望输出：

```text
Directory foundation verified.
SQL schema baseline verified.
Foundation verification passed.
```
````

- [ ] **Step 4: Run the combined verification script again**

Run:

```bash
bash scripts/verify-foundation.sh
```

Expected output:

```text
Directory foundation verified.
SQL schema baseline verified.
Foundation verification passed.
```

Expected exit code: `0`.

- [ ] **Step 5: Commit the verification runbook**

Run:

```bash
git status --short
git add scripts/verify-foundation.sh docs/部署说明.md
git commit -m "docs: add foundation verification runbook"
```

Expected result: a commit containing the combined verification script and deployment documentation update.

## Self-Review

Spec coverage:

- Project directories: covered by Task 1.
- Backend and frontend environment examples: covered by Task 1.
- V1.0 database schema: covered by Task 2.
- Activity, camp, apply, member, favorite tables: covered by Task 2.
- User WeChat extension fields: covered by Task 2.
- Joined people includes leader: covered by Task 2 using `max_people` and `joined_people` defaults of `1`.
- Verification before later implementation: covered by Task 3.

Plan boundaries:

- Backend PHP code is not in this plan because FastAdmin scaffolding should happen after the foundation is verified.
- Frontend Vue code is not in this plan because Uni-app scaffolding should happen after the foundation is verified.
- Payment, IM, marketplace, social feed, recommendations, points, and membership are outside V1.0 and are not planned here.

Execution evidence required:

- `bash scripts/verify-directories.sh` exits `0`.
- `bash scripts/verify-sql-schema.sh` exits `0`.
- `bash scripts/verify-foundation.sh` exits `0`.
- Each task creates its own commit.
