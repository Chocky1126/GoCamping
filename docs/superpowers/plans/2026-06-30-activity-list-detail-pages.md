# Activity List Detail Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the activity list and detail page shells into V1.0 usable pages with pagination, API wiring, and a development mock fallback.

**Architecture:** Keep API contracts in `frontend/src/api/activity.ts`, put mock fallback data in a separate `frontend/src/api/activity.mock.ts`, and keep page state local to each page. The pages call the real API first; when the backend is not installed or unreachable, they fall back to deterministic local activity data so H5 and miniapp UI work can continue.

**Tech Stack:** Uni-app, Vue 3 `<script setup>`, TypeScript, Pinia-ready request layer, Wot Design Uni.

---

### Task 1: Activity Page Verification

**Files:**
- Create: `frontend/scripts/verify-activity-pages.mjs`
- Modify: `frontend/package.json`

- [ ] **Step 1: Write the failing verification script**

Create a Node verifier that checks the activity API, mock fallback, list page, and detail page contain the expected V1.0 behavior markers.

- [ ] **Step 2: Run the verifier and confirm RED**

Run: `pnpm --dir frontend run verify:activity-pages`

Expected: FAIL because the mock fallback and detail page behavior are not implemented yet.

- [ ] **Step 3: Commit**

```bash
git add frontend/package.json frontend/scripts/verify-activity-pages.mjs docs/superpowers/plans/2026-06-30-activity-list-detail-pages.md
git commit -m "test: add activity page verifier"
```

### Task 2: Activity API Mock Fallback

**Files:**
- Create: `frontend/src/api/activity.mock.ts`
- Modify: `frontend/src/api/activity.ts`

- [ ] **Step 1: Implement typed activity contracts**

Add query, summary, detail, leader, camp, and user-state interfaces that match `docs/接口文档.md`.

- [ ] **Step 2: Implement deterministic mock list/detail**

Add two mock activities with different status and audit modes. Implement pagination, keyword filtering, status filtering, and detail lookup.

- [ ] **Step 3: Wrap real API with fallback**

Keep the existing `/activity/list` and `/activity/detail` calls. If the request fails in local development, return mock data and log a concise warning.

- [ ] **Step 4: Run verifier and typecheck**

Run:

```bash
pnpm --dir frontend run verify:activity-pages
pnpm --dir frontend run typecheck
```

Expected: PASS.

### Task 3: Activity List Page

**Files:**
- Modify: `frontend/src/pages/activity/list.vue`

- [ ] **Step 1: Load activities on page load**

Use `onLoad` to fetch the first page and maintain `activities`, `page`, `pageSize`, `total`, `loading`, `finished`, and `errorText`.

- [ ] **Step 2: Support search and status filter**

Use `wd-search` for keyword input and compact status chips for `报名中`, `已满员`, `已结束`.

- [ ] **Step 3: Support pull refresh and reach-bottom pagination**

Use `onPullDownRefresh` to reload and `onReachBottom` to fetch the next page.

- [ ] **Step 4: Navigate to detail**

Tap an `ActivityCard` to navigate to `/pages/activity/detail?id=<id>`.

### Task 4: Activity Detail Page

**Files:**
- Modify: `frontend/src/pages/activity/detail.vue`

- [ ] **Step 1: Load detail by route id**

Use `onLoad` to read `id`, call `getActivityDetail`, and show loading/error states.

- [ ] **Step 2: Render V1.0 key fields**

Show title, status, address, meeting place, time, fee, capacity, leader, camp, content, equipment, suitable people, and audit mode.

- [ ] **Step 3: Render报名状态 action**

Compute `applyButtonText` from `apply_status`, `status`, and capacity. Only navigate to apply confirmation when the activity can be applied to.

- [ ] **Step 4: Run full frontend verification**

Run:

```bash
pnpm --dir frontend run verify:scaffold
pnpm --dir frontend run verify:activity-pages
pnpm --dir frontend run typecheck
pnpm --dir frontend run build:h5
```

Expected: PASS, except third-party Wot Design Uni Sass deprecation warnings may appear during build.

