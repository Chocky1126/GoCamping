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

The Uni-app Vue3 scaffold is initialized. Use Wot Design Uni through Uni-app `easycom` rules in `src/pages.json`.

## Local Verification

This machine may not have global `node` or `npm`. Use the Codex bundled runtime:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend install
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend run verify:scaffold
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend run typecheck
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend run build:h5
```

The H5 build currently emits Sass deprecation warnings from Wot Design Uni internals, but exits successfully.
