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
