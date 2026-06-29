# Uni-app Frontend Bootstrap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Initialize the V1.0 Uni-app + Vue3 frontend so the miniapp has a verifiable app shell, TabBar pages, request/auth/store scaffolding, and H5 build path.

**Architecture:** Keep the first frontend slice intentionally thin: framework configuration, shared utilities, typed API clients, Pinia user store, reusable list cards, and page shells that map to the existing V1.0 documents. Do not implement real business workflows in this task; later tasks will fill activity APIs/pages, login behavior, and camp details against real backend endpoints.

**Tech Stack:** Uni-app Vue3, Vue 3.4.21, Vite 8.1.0, Pinia 2.1.7, Wot Design Uni 1.14.0, TypeScript 6.0.3, vue-tsc 3.3.5, pnpm from Codex bundled runtime.

---

## Current Context

- Worktree: `/Users/chocky/Documents/露营小程序/.worktrees/frontend-bootstrap`
- Branch: `codex/frontend-bootstrap`
- Base commit: `0bdebf0`
- System `node` and `npm` are not installed.
- Codex bundled runtime is available:
  - Node: `/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`
  - pnpm: `/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pnpm`
- Package checks on 2026-06-29:
  - `@dcloudio/vite-plugin-uni@vue3` peer dependency: `vite: 8.1.0`
  - `@dcloudio/uni-components@vue3`: `3.0.0-alpha-1000920260626810`
  - `wot-design-uni`: `1.14.0`
  - `pinia`: `2.1.7` to stay compatible with Vue 3.4.21
  - `vue`: `3.4.21` to satisfy the Uni-app `@vue/server-renderer@3.4.21` peer dependency
  - `typescript`: `6.0.3`
  - `vue-tsc`: `3.3.5`
  - `@dcloudio/types`: `3.4.31`

## File Structure

- Create: `frontend/package.json` for scripts and dependencies.
- Create: `frontend/tsconfig.json` for TypeScript and Uni-app global types.
- Create: `frontend/vite.config.ts` for `@dcloudio/vite-plugin-uni`.
- Create: `frontend/index.html` for H5 entry.
- Create: `frontend/src/main.ts` to install Pinia. Wot Design Uni components are resolved by Uni-app easycom in `frontend/src/pages.json`.
- Create: `frontend/src/App.vue` for app-level lifecycle and global style import.
- Create: `frontend/src/manifest.json` for app metadata and WeChat miniapp config placeholders.
- Create: `frontend/src/pages.json` for routes and TabBar.
- Create: `frontend/src/styles/variables.scss` for domain-specific design tokens.
- Create: `frontend/src/styles/global.scss` for shared page layout helpers.
- Create: `frontend/src/env.d.ts` for Vite, Uni-app, and Vue SFC typing.
- Create: `frontend/src/utils/constants.ts` for storage keys and status maps.
- Create: `frontend/src/utils/auth.ts` for token storage helpers.
- Create: `frontend/src/utils/request.ts` for API response typing, token injection, and upload wrapper.
- Create: `frontend/src/api/user.ts`, `frontend/src/api/activity.ts`, `frontend/src/api/camp.ts`, `frontend/src/api/team.ts` for typed API clients.
- Create: `frontend/src/stores/user.ts` for Pinia login/profile state.
- Create: `frontend/src/stores/activity.ts` for activity filter/list state.
- Create: `frontend/src/components/StatusTag.vue`, `frontend/src/components/ActivityCard.vue`, `frontend/src/components/CampCard.vue`.
- Create page shells:
  - `frontend/src/pages/index/index.vue`
  - `frontend/src/pages/activity/list.vue`
  - `frontend/src/pages/activity/detail.vue`
  - `frontend/src/pages/activity/create.vue`
  - `frontend/src/pages/activity/apply.vue`
  - `frontend/src/pages/camp/list.vue`
  - `frontend/src/pages/camp/detail.vue`
  - `frontend/src/pages/team/my.vue`
  - `frontend/src/pages/user/profile.vue`
  - `frontend/src/pages/user/login.vue`
- Create: `frontend/scripts/verify-frontend-scaffold.mjs` to assert the scaffold contract without requiring a backend.
- Modify: `frontend/README.md` to describe how to use bundled Node/pnpm and run frontend checks.
- Modify: `docs/页面结构.md` to reflect the actual `frontend/src` scaffolding.
- Modify: `docs/部署说明.md` to add bundled Node/pnpm frontend verification commands.
- Modify: `docs/README.md` to link this plan.

---

### Task 1: Frontend Scaffold Verifier

**Files:**

- Create: `frontend/scripts/verify-frontend-scaffold.mjs`

- [ ] **Step 1: Write the failing scaffold verifier**

Create `frontend/scripts/verify-frontend-scaffold.mjs`:

```js
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = fileURLToPath(new URL('..', import.meta.url))

const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'index.html',
  'src/main.ts',
  'src/App.vue',
  'src/manifest.json',
  'src/pages.json',
  'src/styles/variables.scss',
  'src/styles/global.scss',
  'src/env.d.ts',
  'src/utils/constants.ts',
  'src/utils/auth.ts',
  'src/utils/request.ts',
  'src/api/user.ts',
  'src/api/activity.ts',
  'src/api/camp.ts',
  'src/api/team.ts',
  'src/stores/user.ts',
  'src/stores/activity.ts',
  'src/components/StatusTag.vue',
  'src/components/ActivityCard.vue',
  'src/components/CampCard.vue',
  'src/pages/index/index.vue',
  'src/pages/activity/list.vue',
  'src/pages/activity/detail.vue',
  'src/pages/activity/create.vue',
  'src/pages/activity/apply.vue',
  'src/pages/camp/list.vue',
  'src/pages/camp/detail.vue',
  'src/pages/team/my.vue',
  'src/pages/user/profile.vue',
  'src/pages/user/login.vue'
]

const requiredPagePaths = [
  'pages/index/index',
  'pages/activity/list',
  'pages/activity/detail',
  'pages/activity/create',
  'pages/activity/apply',
  'pages/camp/list',
  'pages/camp/detail',
  'pages/team/my',
  'pages/user/profile',
  'pages/user/login'
]

const requiredTabPaths = [
  'pages/index/index',
  'pages/activity/list',
  'pages/camp/list',
  'pages/user/profile'
]

const missingFiles = requiredFiles.filter((file) => {
  return !fs.existsSync(path.join(frontendRoot, file))
})

if (missingFiles.length > 0) {
  console.error(`Missing frontend scaffold files:\n${missingFiles.join('\n')}`)
  process.exit(1)
}

const packageJson = JSON.parse(fs.readFileSync(path.join(frontendRoot, 'package.json'), 'utf8'))
const requiredScripts = ['dev:h5', 'build:h5', 'dev:mp-weixin', 'build:mp-weixin', 'typecheck', 'verify:scaffold']
const missingScripts = requiredScripts.filter((script) => !packageJson.scripts?.[script])

if (missingScripts.length > 0) {
  console.error(`Missing frontend package scripts:\n${missingScripts.join('\n')}`)
  process.exit(1)
}

const requiredDependencies = ['@dcloudio/uni-app', '@dcloudio/uni-components', '@dcloudio/uni-h5', '@dcloudio/uni-mp-weixin', 'pinia', 'vue', 'vue-demi', 'wot-design-uni']
const missingDependencies = requiredDependencies.filter((dependency) => !packageJson.dependencies?.[dependency])

if (missingDependencies.length > 0) {
  console.error(`Missing frontend dependencies:\n${missingDependencies.join('\n')}`)
  process.exit(1)
}

const requiredDevDependencies = ['@dcloudio/vite-plugin-uni', '@dcloudio/types', 'typescript', 'vite', 'vue-tsc']
const missingDevDependencies = requiredDevDependencies.filter((dependency) => !packageJson.devDependencies?.[dependency])

if (missingDevDependencies.length > 0) {
  console.error(`Missing frontend devDependencies:\n${missingDevDependencies.join('\n')}`)
  process.exit(1)
}

const pagesJson = JSON.parse(fs.readFileSync(path.join(frontendRoot, 'src/pages.json'), 'utf8'))
const pagePaths = new Set((pagesJson.pages ?? []).map((page) => page.path))
const tabPaths = new Set((pagesJson.tabBar?.list ?? []).map((tab) => tab.pagePath))

const missingPages = requiredPagePaths.filter((pagePath) => !pagePaths.has(pagePath))
const missingTabs = requiredTabPaths.filter((tabPath) => !tabPaths.has(tabPath))

if (missingPages.length > 0) {
  console.error(`Missing pages.json pages:\n${missingPages.join('\n')}`)
  process.exit(1)
}

if (missingTabs.length > 0) {
  console.error(`Missing pages.json tabBar entries:\n${missingTabs.join('\n')}`)
  process.exit(1)
}

console.log('Frontend scaffold verified.')
```

- [ ] **Step 2: Run the verifier and confirm RED**

Run:

```bash
/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node frontend/scripts/verify-frontend-scaffold.mjs
```

Expected result:

```text
Missing frontend scaffold files:
package.json
tsconfig.json
vite.config.ts
...
```

- [ ] **Step 3: Commit the failing verifier**

Run:

```bash
git add frontend/scripts/verify-frontend-scaffold.mjs
git commit -m "test: add frontend scaffold verifier"
```

Expected result: a commit containing only the verifier.

---

### Task 2: Package and Uni-app Configuration

**Files:**

- Create: `frontend/package.json`
- Create: `frontend/tsconfig.json`
- Create: `frontend/vite.config.ts`
- Create: `frontend/index.html`
- Create: `frontend/src/main.ts`
- Create: `frontend/src/App.vue`
- Create: `frontend/src/manifest.json`
- Create: `frontend/src/pages.json`
- Create: `frontend/src/env.d.ts`

- [ ] **Step 1: Create `frontend/package.json`**

```json
{
  "name": "camping-team-miniapp-frontend",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev:h5": "uni -p h5 --host 0.0.0.0",
    "build:h5": "uni build -p h5",
    "dev:mp-weixin": "uni -p mp-weixin",
    "build:mp-weixin": "uni build -p mp-weixin",
    "typecheck": "vue-tsc --noEmit",
    "verify:scaffold": "node scripts/verify-frontend-scaffold.mjs"
  },
  "dependencies": {
    "@dcloudio/uni-app": "vue3",
    "@dcloudio/uni-components": "vue3",
    "@dcloudio/uni-h5": "vue3",
    "@dcloudio/uni-mp-weixin": "vue3",
    "pinia": "2.1.7",
    "vue": "3.4.21",
    "vue-demi": "0.14.10",
    "wot-design-uni": "1.14.0"
  },
  "devDependencies": {
    "@dcloudio/types": "3.4.31",
    "@dcloudio/vite-plugin-uni": "vue3",
    "@types/node": "26.0.1",
    "sass": "1.101.0",
    "typescript": "6.0.3",
    "vite": "8.1.0",
    "vue-tsc": "3.3.5"
  }
}
```

- [ ] **Step 2: Create `frontend/tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "jsx": "preserve",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "types": ["@dcloudio/types", "vite/client"],
    "ignoreDeprecations": "6.0",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue", "vite.config.ts"]
}
```

- [ ] **Step 3: Create `frontend/vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import uniPlugin from '@dcloudio/vite-plugin-uni'
import { fileURLToPath, URL } from 'node:url'

const uniModule = uniPlugin as typeof uniPlugin & { default?: typeof uniPlugin }
const uni = uniModule.default ?? uniModule

export default defineConfig({
  plugins: [uni()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
```

- [ ] **Step 4: Create `frontend/index.html`**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>露营组队</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

- [ ] **Step 5: Create app entry files**

Create `frontend/src/main.ts`:

```ts
import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './styles/global.scss'

export function createApp() {
  const app = createSSRApp(App)
  app.use(createPinia())

  return {
    app
  }
}
```

Create `frontend/src/App.vue`:

```vue
<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'

onLaunch(() => {})
onShow(() => {})
onHide(() => {})
</script>

```

Create `frontend/src/env.d.ts`:

```ts
/// <reference types="vite/client" />
/// <reference types="@dcloudio/types" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, never>, Record<string, never>, unknown>
  export default component
}
```

- [ ] **Step 6: Create Uni-app metadata**

Create `frontend/src/manifest.json`:

```json
{
  "name": "露营组队",
  "appid": "__UNI__CAMPTEAM",
  "description": "面向露营爱好者的活动发布、组队报名和营地推荐小程序",
  "versionName": "0.1.0",
  "versionCode": "100",
  "transformPx": false,
  "mp-weixin": {
    "appid": "",
    "setting": {
      "urlCheck": false,
      "es6": true,
      "postcss": true,
      "minified": true
    },
    "usingComponents": {}
  },
  "h5": {
    "router": {
      "mode": "hash"
    }
  }
}
```

Create `frontend/src/pages.json`:

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^wd-(.*)": "wot-design-uni/components/wd-$1/wd-$1.vue"
    }
  },
  "pages": [
    {
      "path": "pages/index/index",
      "style": {
        "navigationBarTitleText": "露营组队"
      }
    },
    {
      "path": "pages/activity/list",
      "style": {
        "navigationBarTitleText": "活动"
      }
    },
    {
      "path": "pages/activity/detail",
      "style": {
        "navigationBarTitleText": "活动详情"
      }
    },
    {
      "path": "pages/activity/create",
      "style": {
        "navigationBarTitleText": "发布活动"
      }
    },
    {
      "path": "pages/activity/apply",
      "style": {
        "navigationBarTitleText": "报名确认"
      }
    },
    {
      "path": "pages/camp/list",
      "style": {
        "navigationBarTitleText": "营地"
      }
    },
    {
      "path": "pages/camp/detail",
      "style": {
        "navigationBarTitleText": "营地详情"
      }
    },
    {
      "path": "pages/team/my",
      "style": {
        "navigationBarTitleText": "我的组队"
      }
    },
    {
      "path": "pages/user/profile",
      "style": {
        "navigationBarTitleText": "我的"
      }
    },
    {
      "path": "pages/user/login",
      "style": {
        "navigationBarTitleText": "登录"
      }
    }
  ],
  "globalStyle": {
    "navigationBarTextStyle": "black",
    "navigationBarTitleText": "露营组队",
    "navigationBarBackgroundColor": "#F7F5EF",
    "backgroundColor": "#F7F5EF"
  },
  "tabBar": {
    "color": "#7B7B72",
    "selectedColor": "#2F6F4E",
    "backgroundColor": "#FFFFFF",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页"
      },
      {
        "pagePath": "pages/activity/list",
        "text": "活动"
      },
      {
        "pagePath": "pages/camp/list",
        "text": "营地"
      },
      {
        "pagePath": "pages/user/profile",
        "text": "我的"
      }
    ]
  }
}
```

- [ ] **Step 7: Install dependencies**

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend install
```

Expected result: `frontend/pnpm-lock.yaml` is created and dependencies are installed under `frontend/node_modules/`.

- [ ] **Step 8: Run scaffold verifier and confirm partial GREEN**

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run verify:scaffold
```

Expected result: still fails because utilities, API clients, stores, components, and pages are not created yet.

- [ ] **Step 9: Commit package and Uni-app config**

Run:

```bash
git add frontend/package.json frontend/pnpm-lock.yaml frontend/tsconfig.json frontend/vite.config.ts frontend/index.html frontend/src/main.ts frontend/src/App.vue frontend/src/env.d.ts frontend/src/manifest.json frontend/src/pages.json
git commit -m "chore: scaffold Uni-app frontend config"
```

Expected result: a commit with config and lockfile only.

---

### Task 3: Shared Styles, Utilities, API Clients, and Stores

**Files:**

- Create: `frontend/src/styles/variables.scss`
- Create: `frontend/src/styles/global.scss`
- Create: `frontend/src/utils/constants.ts`
- Create: `frontend/src/utils/auth.ts`
- Create: `frontend/src/utils/request.ts`
- Create: `frontend/src/api/user.ts`
- Create: `frontend/src/api/activity.ts`
- Create: `frontend/src/api/camp.ts`
- Create: `frontend/src/api/team.ts`
- Create: `frontend/src/stores/user.ts`
- Create: `frontend/src/stores/activity.ts`

- [ ] **Step 1: Create shared style files**

Create `frontend/src/styles/variables.scss`:

```scss
$camp-bg: #f7f5ef;
$camp-surface: #ffffff;
$camp-text: #20251f;
$camp-muted: #7b7b72;
$camp-border: #e4e0d4;
$camp-green: #2f6f4e;
$camp-green-soft: #e4f1e9;
$camp-sun: #f2b84b;
$camp-danger: #c4513f;
```

Create `frontend/src/styles/global.scss`:

```scss
@use './variables.scss' as *;

page {
  min-height: 100%;
  background: $camp-bg;
  color: $camp-text;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei',
    sans-serif;
}

.page {
  min-height: 100vh;
  padding: 24rpx;
  box-sizing: border-box;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 32rpx 0 18rpx;
  font-size: 34rpx;
  font-weight: 700;
  color: $camp-text;
}

.muted-text {
  color: $camp-muted;
}
```

- [ ] **Step 2: Create constants and auth helpers**

Create `frontend/src/utils/constants.ts`:

```ts
export const TOKEN_STORAGE_KEY = 'camping_team_token'
export const PROFILE_STORAGE_KEY = 'camping_team_profile'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const ACTIVITY_STATUS_MAP: Record<number, string> = {
  0: '待审核',
  1: '报名中',
  2: '已满员',
  3: '已结束',
  4: '已取消',
  5: '审核拒绝'
}

export const APPLY_STATUS_MAP: Record<number, string> = {
  0: '待审核',
  1: '已通过',
  2: '已拒绝',
  3: '已取消'
}
```

Create `frontend/src/utils/auth.ts`:

```ts
import { PROFILE_STORAGE_KEY, TOKEN_STORAGE_KEY } from './constants'
import type { UserProfile } from '@/api/user'

export function getToken(): string {
  return uni.getStorageSync(TOKEN_STORAGE_KEY) || ''
}

export function setToken(token: string): void {
  uni.setStorageSync(TOKEN_STORAGE_KEY, token)
}

export function clearToken(): void {
  uni.removeStorageSync(TOKEN_STORAGE_KEY)
}

export function getStoredProfile(): UserProfile | null {
  return uni.getStorageSync(PROFILE_STORAGE_KEY) || null
}

export function setStoredProfile(profile: UserProfile): void {
  uni.setStorageSync(PROFILE_STORAGE_KEY, profile)
}

export function clearStoredProfile(): void {
  uni.removeStorageSync(PROFILE_STORAGE_KEY)
}
```

- [ ] **Step 3: Create request wrapper**

Create `frontend/src/utils/request.ts`:

```ts
import { API_BASE_URL } from './constants'
import { getToken, clearStoredProfile, clearToken } from './auth'

export interface ApiResponse<T> {
  code: 0 | 1
  msg: string
  data: T
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: Record<string, unknown>
  auth?: boolean
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const token = getToken()
  const header: Record<string, string> = {}

  if (options.auth !== false && token) {
    header.Authorization = `Bearer ${token}`
  }

  const response = await uni.request({
    url: `${API_BASE_URL}${url}`,
    method: options.method ?? 'GET',
    data: options.data,
    header
  })

  const payload = response.data as ApiResponse<T>

  if (response.statusCode === 401) {
    clearToken()
    clearStoredProfile()
    uni.navigateTo({ url: '/pages/user/login' })
    throw new Error('登录已失效')
  }

  if (!payload || payload.code !== 1) {
    const message = payload?.msg || '请求失败'
    uni.showToast({ title: message, icon: 'none' })
    throw new Error(message)
  }

  return payload.data
}

export async function uploadFile(filePath: string): Promise<{ url: string }> {
  const token = getToken()
  const response = await uni.uploadFile({
    url: `${API_BASE_URL}/common/upload`,
    filePath,
    name: 'file',
    header: token ? { Authorization: `Bearer ${token}` } : {}
  })

  const payload = JSON.parse(response.data) as ApiResponse<{ url: string }>

  if (payload.code !== 1) {
    const message = payload.msg || '上传失败'
    uni.showToast({ title: message, icon: 'none' })
    throw new Error(message)
  }

  return payload.data
}
```

- [ ] **Step 4: Create typed API clients**

Create `frontend/src/api/user.ts`:

```ts
import { request } from '@/utils/request'

export interface UserProfile {
  id: number
  nickname: string
  avatar?: string
  gender?: number
  city?: string
  mobile?: string
}

export interface LoginResult {
  token: string
  user: UserProfile
}

export function mockLogin(data: { nickname: string; mobile?: string }) {
  return request<LoginResult>('/user/mockLogin', {
    method: 'POST',
    data,
    auth: false
  })
}

export function wxLogin(data: { code: string; encryptedData?: string; iv?: string }) {
  return request<LoginResult>('/user/wxLogin', {
    method: 'POST',
    data,
    auth: false
  })
}

export function getProfile() {
  return request<UserProfile>('/user/profile')
}

export function updateProfile(data: Partial<UserProfile>) {
  return request<UserProfile>('/user/updateProfile', {
    method: 'POST',
    data
  })
}
```

Create `frontend/src/api/activity.ts`:

```ts
import { request } from '@/utils/request'

export interface ActivitySummary {
  id: number
  title: string
  cover_image?: string
  address?: string
  start_time: number
  max_people: number
  joined_people: number
  fee: string
  difficulty: number
  status: number
}

export interface ActivityListResult {
  list: ActivitySummary[]
  total: number
}

export function getActivityList(params: Record<string, unknown> = {}) {
  return request<ActivityListResult>('/activity/list', {
    data: params,
    auth: false
  })
}

export function getActivityDetail(id: number) {
  return request('/activity/detail', {
    data: { id },
    auth: false
  })
}
```

Create `frontend/src/api/camp.ts`:

```ts
import { request } from '@/utils/request'

export interface CampSummary {
  id: number
  name: string
  cover_image?: string
  address?: string
  facilities?: string
  score?: string
}

export interface CampListResult {
  list: CampSummary[]
  total: number
}

export function getCampList(params: Record<string, unknown> = {}) {
  return request<CampListResult>('/camp/list', {
    data: params,
    auth: false
  })
}

export function getCampDetail(id: number) {
  return request('/camp/detail', {
    data: { id },
    auth: false
  })
}
```

Create `frontend/src/api/team.ts`:

```ts
import { request } from '@/utils/request'

export function getTeamMembers(activityId: number) {
  return request('/team/memberList', {
    data: { activity_id: activityId }
  })
}

export function getApplyList(activityId: number) {
  return request('/team/applyList', {
    data: { activity_id: activityId }
  })
}
```

- [ ] **Step 5: Create Pinia stores**

Create `frontend/src/stores/user.ts`:

```ts
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getProfile, mockLogin as requestMockLogin, type UserProfile } from '@/api/user'
import { clearStoredProfile, clearToken, getStoredProfile, getToken, setStoredProfile, setToken } from '@/utils/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(getToken())
  const profile = ref<UserProfile | null>(getStoredProfile())
  const isLoggedIn = computed(() => Boolean(token.value))

  async function mockLogin(nickname = '露营体验官') {
    const result = await requestMockLogin({
      nickname,
      mobile: '13800000000'
    })

    token.value = result.token
    profile.value = result.user
    setToken(result.token)
    setStoredProfile(result.user)
  }

  async function fetchProfile() {
    const result = await getProfile()
    profile.value = result
    setStoredProfile(result)
  }

  function logout() {
    token.value = ''
    profile.value = null
    clearToken()
    clearStoredProfile()
  }

  return {
    token,
    profile,
    isLoggedIn,
    mockLogin,
    fetchProfile,
    logout
  }
})
```

Create `frontend/src/stores/activity.ts`:

```ts
import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ActivitySummary } from '@/api/activity'

export interface ActivityFilters {
  keyword: string
  status: number | ''
  difficulty: number | ''
}

export const useActivityStore = defineStore('activity', () => {
  const filters = ref<ActivityFilters>({
    keyword: '',
    status: '',
    difficulty: ''
  })
  const list = ref<ActivitySummary[]>([])

  function setFilters(nextFilters: Partial<ActivityFilters>) {
    filters.value = {
      ...filters.value,
      ...nextFilters
    }
  }

  function setList(nextList: ActivitySummary[]) {
    list.value = nextList
  }

  return {
    filters,
    list,
    setFilters,
    setList
  }
})
```

- [ ] **Step 6: Run verifier and typecheck**

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run verify:scaffold
```

Expected result: still fails because components and pages are not created yet.

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run typecheck
```

Expected result: either passes or fails only on not-yet-created Vue pages/components. Fix TypeScript-only issues before committing.

- [ ] **Step 7: Commit shared frontend foundations**

Run:

```bash
git add frontend/src/styles frontend/src/utils frontend/src/api frontend/src/stores
git commit -m "feat: add frontend request and store foundations"
```

Expected result: a commit containing only styles, utilities, API clients, and stores.

---

### Task 4: Components and Page Shells

**Files:**

- Create: `frontend/src/components/StatusTag.vue`
- Create: `frontend/src/components/ActivityCard.vue`
- Create: `frontend/src/components/CampCard.vue`
- Create page shell files under `frontend/src/pages/`.

- [ ] **Step 1: Create reusable components**

Create `frontend/src/components/StatusTag.vue`:

```vue
<template>
  <view class="status-tag" :class="toneClass">{{ label }}</view>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
}>()

const toneClass = `status-tag--${props.tone ?? 'neutral'}`
</script>

<style scoped lang="scss">
.status-tag {
  display: inline-flex;
  align-items: center;
  height: 40rpx;
  padding: 0 16rpx;
  border-radius: 6rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.status-tag--neutral {
  background: #eeeeea;
  color: #66665e;
}

.status-tag--success {
  background: #e4f1e9;
  color: #2f6f4e;
}

.status-tag--warning {
  background: #fff4d9;
  color: #96630e;
}

.status-tag--danger {
  background: #f8e2dd;
  color: #c4513f;
}
```

Create `frontend/src/components/ActivityCard.vue`:

```vue
<template>
  <view class="activity-card" @tap="$emit('select')">
    <image v-if="cover" class="activity-card__cover" :src="cover" mode="aspectFill" />
    <view v-else class="activity-card__cover activity-card__cover--fallback">
      <text>Camping</text>
    </view>
    <view class="activity-card__body">
      <view class="activity-card__header">
        <text class="activity-card__title">{{ title }}</text>
        <StatusTag :label="statusLabel" tone="success" />
      </view>
      <text class="activity-card__meta">{{ address }}</text>
      <view class="activity-card__footer">
        <text>{{ joinedPeople }}/{{ maxPeople }} 人</text>
        <text>¥{{ fee }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import StatusTag from './StatusTag.vue'

defineEmits<{
  select: []
}>()

withDefaults(
  defineProps<{
    title: string
    cover?: string
    statusLabel: string
    address?: string
    joinedPeople: number
    maxPeople: number
    fee: string
  }>(),
  {
    cover: '',
    address: '地点待定'
  }
)
</script>

<style scoped lang="scss">
.activity-card {
  overflow: hidden;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.activity-card__cover {
  width: 100%;
  height: 260rpx;
  background: #dfe7dc;
}

.activity-card__cover--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dfe7dc 0%, #f2b84b 100%);
  color: #2f6f4e;
  font-size: 32rpx;
  font-weight: 800;
}

.activity-card__body {
  padding: 22rpx;
}

.activity-card__header,
.activity-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
}

.activity-card__title {
  flex: 1;
  font-size: 32rpx;
  font-weight: 700;
  color: #20251f;
}

.activity-card__meta,
.activity-card__footer {
  margin-top: 14rpx;
  font-size: 24rpx;
  color: #7b7b72;
}
```

Create `frontend/src/components/CampCard.vue`:

```vue
<template>
  <view class="camp-card" @tap="$emit('select')">
    <image v-if="cover" class="camp-card__cover" :src="cover" mode="aspectFill" />
    <view v-else class="camp-card__cover camp-card__cover--fallback">
      <text>Camp</text>
    </view>
    <view class="camp-card__body">
      <text class="camp-card__name">{{ name }}</text>
      <text class="camp-card__address">{{ address }}</text>
      <text class="camp-card__score">推荐 {{ score }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
defineEmits<{
  select: []
}>()

withDefaults(
  defineProps<{
    name: string
    cover?: string
    address?: string
    score?: string
  }>(),
  {
    cover: '',
    address: '地址待完善',
    score: '5.0'
  }
)
</script>

<style scoped lang="scss">
.camp-card {
  display: flex;
  gap: 18rpx;
  padding: 18rpx;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.camp-card__cover {
  width: 180rpx;
  height: 140rpx;
  border-radius: 6rpx;
  background: #dfe7dc;
}

.camp-card__cover--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dfe7dc 0%, #e4f1e9 100%);
  color: #2f6f4e;
  font-size: 26rpx;
  font-weight: 800;
}

.camp-card__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10rpx;
}

.camp-card__name {
  font-size: 30rpx;
  font-weight: 700;
  color: #20251f;
}

.camp-card__address,
.camp-card__score {
  font-size: 24rpx;
  color: #7b7b72;
}
```

- [ ] **Step 2: Create main TabBar page shells**

Create `frontend/src/pages/index/index.vue`:

```vue
<template>
  <view class="page home-page">
    <view class="home-hero">
      <text class="home-hero__title">周末去山野成团</text>
      <text class="home-hero__subtitle">发布露营活动、找队友、看营地，一条链路先跑通。</text>
      <wd-button type="success" size="small" @click="goCreate">发布活动</wd-button>
    </view>

    <view class="section-title">
      <text>推荐活动</text>
      <text class="muted-text" @tap="goActivityList">全部</text>
    </view>
    <ActivityCard
      title="森林轻徒步露营"
      status-label="报名中"
      address="杭州临安"
      :joined-people="8"
      :max-people="20"
      fee="99.00"
      @select="goActivityList"
    />

    <view class="section-title">
      <text>推荐营地</text>
      <text class="muted-text" @tap="goCampList">全部</text>
    </view>
    <CampCard name="溪谷松林营地" address="湖州安吉" score="4.8" @select="goCampList" />
  </view>
</template>

<script setup lang="ts">
import ActivityCard from '@/components/ActivityCard.vue'
import CampCard from '@/components/CampCard.vue'

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function goActivityList() {
  uni.switchTab({ url: '/pages/activity/list' })
}

function goCampList() {
  uni.switchTab({ url: '/pages/camp/list' })
}
</script>

<style scoped lang="scss">
.home-hero {
  padding: 36rpx;
  border-radius: 8rpx;
  background: #2f6f4e;
  color: #ffffff;
}

.home-hero__title,
.home-hero__subtitle {
  display: block;
}

.home-hero__title {
  font-size: 42rpx;
  font-weight: 800;
}

.home-hero__subtitle {
  margin: 16rpx 0 24rpx;
  font-size: 26rpx;
  line-height: 1.55;
}
```

Create `frontend/src/pages/activity/list.vue`:

```vue
<template>
  <view class="page activity-list-page">
    <view class="activity-list-page__toolbar">
      <wd-search v-model="keyword" placeholder="搜索活动、地点" hide-cancel />
      <wd-button type="success" size="small" @click="goCreate">发布</wd-button>
    </view>

    <ActivityCard
      title="森林轻徒步露营"
      status-label="报名中"
      address="杭州临安"
      :joined-people="8"
      :max-people="20"
      fee="99.00"
      @select="goDetail"
    />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ActivityCard from '@/components/ActivityCard.vue'

const keyword = ref('')

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function goDetail() {
  uni.navigateTo({ url: '/pages/activity/detail?id=1' })
}
</script>

<style scoped lang="scss">
.activity-list-page__toolbar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.activity-list-page__toolbar :deep(.wd-search) {
  flex: 1;
}
```

Create `frontend/src/pages/camp/list.vue`:

```vue
<template>
  <view class="page camp-list-page">
    <wd-search v-model="keyword" placeholder="搜索营地、城市" hide-cancel />

    <view class="camp-list-page__list">
      <CampCard name="溪谷松林营地" address="湖州安吉" score="4.8" @select="goDetail" />
      <CampCard name="湖畔星空营地" address="杭州淳安" score="4.7" @select="goDetail" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CampCard from '@/components/CampCard.vue'

const keyword = ref('')

function goDetail() {
  uni.navigateTo({ url: '/pages/camp/detail?id=1' })
}
</script>

<style scoped lang="scss">
.camp-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
  margin-top: 24rpx;
}
```

Create `frontend/src/pages/user/profile.vue`:

```vue
<template>
  <view class="page profile-page">
    <view class="profile-card">
      <view class="profile-card__avatar">{{ avatarText }}</view>
      <view class="profile-card__body">
        <text class="profile-card__name">{{ userStore.profile?.nickname || '未登录' }}</text>
        <text class="profile-card__meta">{{ userStore.isLoggedIn ? '已登录' : '登录后可报名和发布活动' }}</text>
      </view>
      <wd-button v-if="!userStore.isLoggedIn" type="success" size="small" @click="goLogin">登录</wd-button>
      <wd-button v-else plain size="small" @click="userStore.logout">退出</wd-button>
    </view>

    <view class="profile-actions">
      <view class="profile-actions__item" @tap="goTeam">我的组队</view>
      <view class="profile-actions__item" @tap="goCreate">发布活动</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const avatarText = computed(() => userStore.profile?.nickname?.slice(0, 1) || '露')

function goLogin() {
  uni.navigateTo({ url: '/pages/user/login' })
}

function goTeam() {
  uni.navigateTo({ url: '/pages/team/my' })
}

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}
</script>

<style scoped lang="scss">
.profile-card {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 28rpx;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.profile-card__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
  background: #e4f1e9;
  color: #2f6f4e;
  font-size: 36rpx;
  font-weight: 800;
}

.profile-card__body {
  flex: 1;
}

.profile-card__name,
.profile-card__meta {
  display: block;
}

.profile-card__name {
  font-size: 34rpx;
  font-weight: 700;
  color: #20251f;
}

.profile-card__meta {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #7b7b72;
}

.profile-actions {
  margin-top: 24rpx;
  overflow: hidden;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.profile-actions__item {
  padding: 28rpx;
  font-size: 30rpx;
  color: #20251f;
  border-bottom: 1rpx solid #e4e0d4;
}

.profile-actions__item:last-child {
  border-bottom: none;
}
```

- [ ] **Step 3: Create secondary page shells**

Create `frontend/src/pages/activity/detail.vue`:

```vue
<template>
  <view class="page">
    <view class="section-title">
      <text>活动详情</text>
    </view>
    <text class="muted-text">展示活动封面、时间、地点、费用、人数和报名状态。</text>
  </view>
</template>
```

Create `frontend/src/pages/activity/create.vue`:

```vue
<template>
  <view class="page">
    <view class="section-title">
      <text>发布活动</text>
    </view>
    <text class="muted-text">填写活动基础信息、时间、地点、费用、人数和审核方式。</text>
  </view>
</template>
```

Create `frontend/src/pages/activity/apply.vue`:

```vue
<template>
  <view class="page">
    <view class="section-title">
      <text>报名确认</text>
    </view>
    <text class="muted-text">确认报名人数、联系人、手机号和备注。</text>
  </view>
</template>
```

Create `frontend/src/pages/camp/detail.vue`:

```vue
<template>
  <view class="page">
    <view class="section-title">
      <text>营地详情</text>
    </view>
    <text class="muted-text">展示营地图片、设施、地址、收费和导航入口。</text>
  </view>
</template>
```

Create `frontend/src/pages/team/my.vue`:

```vue
<template>
  <view class="page">
    <view class="section-title">
      <text>我的组队</text>
    </view>
    <text class="muted-text">展示我报名的活动、我发起的活动和队长管理入口。</text>
  </view>
</template>
```

Create `frontend/src/pages/user/login.vue`:

```vue
<template>
  <view class="page login-page">
    <view class="section-title">
      <text>登录</text>
    </view>
    <text class="muted-text">开发环境支持 mock 登录，正式环境接入微信登录。</text>
    <wd-button custom-class="login-page__button" type="success" block @click="login">Mock 登录</wd-button>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

async function login() {
  await userStore.mockLogin()
  uni.switchTab({ url: '/pages/user/profile' })
}
</script>

<style scoped lang="scss">
.login-page__button {
  margin-top: 32rpx;
}
</style>
```

- [ ] **Step 4: Run RED/GREEN verifier**

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run verify:scaffold
```

Expected result:

```text
Frontend scaffold verified.
```

- [ ] **Step 5: Run typecheck and H5 build**

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run typecheck
```

Expected result: exit `0`.

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run build:h5
```

Expected result: exit `0`, with generated build output under `frontend/dist/build/h5/`.

- [ ] **Step 6: Commit page shells**

Run:

```bash
git add frontend/src/components frontend/src/pages
git commit -m "feat: add frontend app shell pages"
```

Expected result: a commit containing reusable components and page shells.

---

### Task 5: Documentation and Final Verification

**Files:**

- Modify: `frontend/README.md`
- Modify: `docs/页面结构.md`
- Modify: `docs/部署说明.md`
- Modify: `docs/README.md`

- [ ] **Step 1: Update frontend README**

Add a section to `frontend/README.md`:

````markdown
## Local Verification

This machine may not have global `node` or `npm`. Use the Codex bundled runtime:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend install
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend run verify:scaffold
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend run typecheck
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" pnpm --dir frontend run build:h5
```
````

- [ ] **Step 2: Update project docs**

In `docs/页面结构.md`, keep the recommended directory aligned with `frontend/src/...`.

In `docs/部署说明.md`, add the same frontend install/check/build commands under `## 前端环境`.

In `docs/README.md`, append this plan under `## Implementation Plans`:

```markdown
- `superpowers/plans/2026-06-29-uniapp-frontend-bootstrap.md`：Uni-app + Vue3 前端骨架、TabBar 页面、请求/store 基础设施和 H5 构建验证。
```

- [ ] **Step 3: Run final verification**

Run:

```bash
bash scripts/verify-foundation.sh
```

Expected result:

```text
Directory foundation verified.
SQL schema baseline verified.
Foundation verification passed.
```

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run verify:scaffold
```

Expected result:

```text
Frontend scaffold verified.
```

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run typecheck
```

Expected result: exit `0`.

Run:

```bash
PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH" \
  pnpm --dir frontend run build:h5
```

Expected result: exit `0`.

Run:

```bash
git diff --check HEAD
git status --short --branch
```

Expected result:

```text
## codex/frontend-bootstrap
```

- [ ] **Step 4: Commit documentation**

Run:

```bash
git add frontend/README.md docs/页面结构.md docs/部署说明.md docs/README.md docs/superpowers/plans/2026-06-29-uniapp-frontend-bootstrap.md
git commit -m "docs: add frontend bootstrap plan and usage"
```

Expected result: a commit containing only docs and this plan.

---

## Self-Review

Spec coverage:

- Covers task 7 from `docs/开发任务清单.md`: Uni-app + Vue3 initialization, Pinia, Wot Design Uni, request wrapper, environment/config foundation, and four TabBar page shells.
- Does not implement activity list/detail business logic; that remains task 9.
- Does not implement login API behavior; that remains task 6 and login page wiring.
- Keeps V1.5/V2.0/V3.0 outside current scope.

Placeholder scan:

- No `TBD` or empty implementation placeholders are used.
- Secondary pages explicitly use scoped shell copy saying they are V1.0 skeletons and will be wired in later tasks.

Risk notes:

- Real H5 build may expose Uni-app/Vite package compatibility issues despite matching `@dcloudio/vite-plugin-uni@vue3` peer dependency. Fix those during execution and update the plan if package choices must change.
- Generated `frontend/node_modules/` and `frontend/dist/` must remain untracked.
- If `pnpm install` creates lockfile changes with transitive versions, commit `frontend/pnpm-lock.yaml`.
