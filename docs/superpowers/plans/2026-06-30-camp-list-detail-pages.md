# Camp List Detail Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the camp list and detail page shells into V1.0 usable pages with pagination, keyword/type filtering, detail fields, and a map navigation entry.

**Architecture:** Keep camp API contracts in `frontend/src/api/camp.ts`, local fallback data in `frontend/src/api/camp.mock.ts`, and page state local to each page. The frontend calls `/api/camp/list` and `/api/camp/detail` first, then silently falls back to deterministic local data while the FastAdmin backend is not installed.

**Tech Stack:** Uni-app, Vue 3 `<script setup>`, TypeScript, Wot Design Uni, existing request wrapper.

---

### Task 1: Camp Page Verification

**Files:**
- Create: `frontend/scripts/verify-camp-pages.mjs`
- Modify: `frontend/package.json`

- [ ] **Step 1: Write the failing verification script**

Create a Node verifier that checks the camp API, mock fallback, list page, and detail page contain the expected V1.0 behavior markers.

- [ ] **Step 2: Run the verifier and confirm RED**

Run: `pnpm --dir frontend run verify:camp-pages`

Expected: FAIL because `src/api/camp.mock.ts` and the page behavior are not implemented yet.

### Task 2: Camp API Mock Fallback

**Files:**
- Create: `frontend/src/api/camp.mock.ts`
- Modify: `frontend/src/api/camp.ts`

- [ ] **Step 1: Implement typed camp contracts**

Add query, summary, and detail interfaces that include `images`, `latitude`, `longitude`, `camp_type`, `facilities`, `parking_info`, `price_desc`, `open_time`, `phone`, and `score`.

- [ ] **Step 2: Implement deterministic mock list/detail**

Add two enabled mock camps. Implement pagination, keyword filtering, and camp type filtering.

- [ ] **Step 3: Wrap real API with silent fallback**

Keep `/camp/list` and `/camp/detail` as the primary path. If the request fails in local development, return mock data without showing a request-failed toast.

### Task 3: Camp List Page

**Files:**
- Modify: `frontend/src/pages/camp/list.vue`

- [ ] **Step 1: Load camps on page load**

Use `onLoad` to fetch the first page and maintain `camps`, `page`, `pageSize`, `total`, `loading`, `finished`, and `errorText`.

- [ ] **Step 2: Support keyword and camp type filters**

Use `wd-search` for keyword input and compact chips for common camp types.

- [ ] **Step 3: Support pull refresh and reach-bottom pagination**

Use `onPullDownRefresh` to reload and `onReachBottom` to fetch the next page.

### Task 4: Camp Detail Page

**Files:**
- Modify: `frontend/src/pages/camp/detail.vue`

- [ ] **Step 1: Load detail by route id**

Use `onLoad` to read `id`, call `getCampDetail`, and show loading/error states.

- [ ] **Step 2: Render V1.0 key fields**

Show name, score, type, address, facilities, parking info, price description, open time, phone, and images/fallback cover.

- [ ] **Step 3: Add map navigation entry**

Use `uni.openLocation` when latitude and longitude exist, otherwise show a toast that location is unavailable.

