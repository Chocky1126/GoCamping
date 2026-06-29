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

## Bootstrap Status

FastAdmin is not installed yet because this machine currently lacks PHP and Composer.

Run from the repository root:

```bash
bash scripts/verify-backend-prereqs.sh
```

Then follow [backend/INSTALL.md](INSTALL.md).
