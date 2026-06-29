# FastAdmin Backend Bootstrap Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prepare the repository to initialize the FastAdmin backend safely once PHP, Composer, and network access are available.

**Architecture:** The backend remains a reserved FastAdmin workspace under `backend/`. Repository-level scripts under `scripts/` verify local prerequisites and provide a guarded bootstrap command, while backend documentation records exact setup commands and current environment limitations.

**Tech Stack:** Bash scripts, FastAdmin / ThinkPHP target backend, PHP >= 7.4, Composer, MySQL, Redis optional.

---

## Scope Check

Task 2 in `docs/开发任务清单.md` asks to initialize the FastAdmin backend. The current machine does not have `php` or `composer`, so a real FastAdmin install cannot be verified in this environment. This plan creates a testable readiness layer first: prerequisite checks, a guarded initializer script, and installation documentation. The actual framework download and Composer install remain gated by the prerequisite script.

## File Structure

- Create: `scripts/verify-backend-prereqs.sh` to verify PHP, Composer, required PHP extensions, and Git.
- Create: `scripts/init-fastadmin-backend.sh` to safely initialize FastAdmin into `backend/` when prerequisites are present.
- Create: `backend/INSTALL.md` to document backend initialization and current environment status.
- Modify: `backend/README.md` to link the install guide and scripts.
- Modify: `docs/部署说明.md` to reference backend prerequisite verification.
- Modify: `docs/README.md` to link this plan.

## Task 1: Backend Prerequisite Verifier

**Files:**

- Create: `scripts/verify-backend-prereqs.sh`

- [ ] **Step 1: Write the backend prerequisite verifier**

Create `scripts/verify-backend-prereqs.sh`:

```bash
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
```

- [ ] **Step 2: Make the verifier executable**

Run:

```bash
chmod +x scripts/verify-backend-prereqs.sh
```

Expected result: `scripts/verify-backend-prereqs.sh` is executable.

- [ ] **Step 3: Run the verifier in the current environment**

Run:

```bash
bash scripts/verify-backend-prereqs.sh
```

Expected output in the current environment:

```text
Missing command: php
Missing command: composer
Backend prerequisites missing.
```

Expected exit code: `1`.

- [ ] **Step 4: Run shell syntax and foundation checks**

Run:

```bash
bash -n scripts/verify-backend-prereqs.sh
bash scripts/verify-foundation.sh
```

Expected output from the foundation command:

```text
Directory foundation verified.
SQL schema baseline verified.
Foundation verification passed.
```

- [ ] **Step 5: Commit the prerequisite verifier**

Run:

```bash
git status --short
git add scripts/verify-backend-prereqs.sh
git commit -m "chore: add backend prerequisite verifier"
```

Expected result: a commit containing only `scripts/verify-backend-prereqs.sh`.

## Task 2: Guarded FastAdmin Initializer

**Files:**

- Create: `scripts/init-fastadmin-backend.sh`

- [ ] **Step 1: Write the guarded initializer**

Create `scripts/init-fastadmin-backend.sh`:

```bash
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
```

- [ ] **Step 2: Make the initializer executable**

Run:

```bash
chmod +x scripts/init-fastadmin-backend.sh
```

Expected result: `scripts/init-fastadmin-backend.sh` is executable.

- [ ] **Step 3: Run syntax checks**

Run:

```bash
bash -n scripts/init-fastadmin-backend.sh
bash -n scripts/verify-backend-prereqs.sh
```

Expected output: no output and exit code `0`.

- [ ] **Step 4: Run the initializer to verify it stops at prerequisites**

Run:

```bash
bash scripts/init-fastadmin-backend.sh
```

Expected output in the current environment:

```text
Missing command: php
Missing command: composer
Backend prerequisites missing.
```

Expected exit code: `1`.

- [ ] **Step 5: Verify no FastAdmin files were downloaded**

Run:

```bash
test ! -f backend/composer.json
test ! -f backend/think
```

Expected output: no output and exit code `0`.

- [ ] **Step 6: Commit the guarded initializer**

Run:

```bash
git status --short
git add scripts/init-fastadmin-backend.sh
git commit -m "chore: add guarded FastAdmin initializer"
```

Expected result: a commit containing only `scripts/init-fastadmin-backend.sh`.

## Task 3: Backend Bootstrap Documentation

**Files:**

- Create: `backend/INSTALL.md`
- Modify: `backend/README.md`
- Modify: `docs/部署说明.md`
- Modify: `docs/README.md`

- [ ] **Step 1: Create the backend install guide**

Create `backend/INSTALL.md`:

````markdown
# FastAdmin Backend Install Guide

This project targets FastAdmin as the backend framework for the camping team miniapp.

## Current Environment Status

The current machine does not provide `php` or `composer`, so FastAdmin cannot be installed or verified here yet.

Run:

```bash
bash scripts/verify-backend-prereqs.sh
```

Expected output before PHP and Composer are installed:

```text
Missing command: php
Missing command: composer
Backend prerequisites missing.
```

## Required Tooling

This repository checks for PHP `>=7.4.0` and PHP extensions used by the planned FastAdmin backend setup: `json`, `curl`, `pdo`, and `bcmath`.

Required commands:

- `php`
- `composer`
- `git`

## Initialize Backend

After prerequisites are installed, run from the repository root:

```bash
bash scripts/init-fastadmin-backend.sh
```

The initializer clones FastAdmin from:

```text
https://github.com/fastadminnet/fastadmin.git
```

Default branch/ref:

```text
1.x-dev
```

Override the source if needed:

```bash
FASTADMIN_REPO=https://github.com/fastadminnet/fastadmin.git FASTADMIN_REF=1.x-dev bash scripts/init-fastadmin-backend.sh
```

## After Initialization

The initializer copies FastAdmin's `.env.sample` to `backend/.env` and runs `composer install` inside `backend/`.

Then configure:

- `backend/.env`
- MySQL database connection.
- Redis connection if enabled.
- WeChat miniapp AppID and secret.
- Upload directory or object storage.

From the repository root, apply the V1.0 schema:

```bash
mysql -u root -p camping_team < backend/database/migrations/001_camping_v1.sql
```
````

- [ ] **Step 2: Update backend README**

Append this section to `backend/README.md`:

````markdown
## Bootstrap Status

FastAdmin is not installed yet because this machine currently lacks PHP and Composer.

Run from the repository root:

```bash
bash scripts/verify-backend-prereqs.sh
```

Then follow `backend/INSTALL.md`.
````

- [ ] **Step 3: Update deployment docs**

Add this subsection under `## 后端环境` in `docs/部署说明.md`:

````markdown
### 后端初始化前置验证

在初始化 FastAdmin 前运行：

```bash
bash scripts/verify-backend-prereqs.sh
```

当前环境如果缺少 PHP 和 Composer，会输出：

```text
Missing command: php
Missing command: composer
Backend prerequisites missing.
```
````

- [ ] **Step 4: Update docs README plan index**

Append this bullet under `## Implementation Plans` in `docs/README.md`:

```markdown
- `superpowers/plans/2026-06-25-fastadmin-backend-bootstrap-readiness.md`：FastAdmin 后端初始化前置验证、受保护初始化脚本和安装说明。
```

- [ ] **Step 5: Run documentation and script verification**

Run:

```bash
rg -n "verify-backend-prereqs|init-fastadmin-backend|FastAdmin Backend Install Guide" backend docs scripts
bash scripts/verify-foundation.sh
bash -n scripts/verify-backend-prereqs.sh
bash -n scripts/init-fastadmin-backend.sh
```

Expected output includes references to `verify-backend-prereqs`, `init-fastadmin-backend`, and `FastAdmin Backend Install Guide`. The foundation command must output:

```text
Directory foundation verified.
SQL schema baseline verified.
Foundation verification passed.
```

- [ ] **Step 6: Commit documentation updates**

Run:

```bash
git status --short
git add backend/INSTALL.md backend/README.md docs/部署说明.md docs/README.md
git commit -m "docs: add FastAdmin backend bootstrap guide"
```

Expected result: a commit containing the backend install guide and docs index updates.

## Self-Review

Spec coverage:

- FastAdmin backend initialization is not executed because PHP and Composer are absent.
- The plan adds repeatable prerequisite verification before any network or Composer action.
- The guarded initializer refuses to overwrite unexpected backend content.
- Backend install docs state the current environment limitation and next commands.

Residual risk:

- The actual FastAdmin installation still requires PHP, Composer, and network access.
- The SQL migration still needs to be applied to a real MySQL/FastAdmin database after backend installation.

Execution evidence required:

- `bash scripts/verify-backend-prereqs.sh` fails with missing PHP/Composer in this environment.
- `bash scripts/init-fastadmin-backend.sh` stops at the prerequisite verifier and does not download files.
- `bash scripts/verify-foundation.sh` continues to pass.
