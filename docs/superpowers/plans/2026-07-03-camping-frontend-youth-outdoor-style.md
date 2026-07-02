# Camping Frontend Youth Outdoor Style Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the selected B "年轻户外潮流" visual direction to the existing uni-app frontend MVP slice.

**Architecture:** Keep the current Uni-app + Vue3 + Wot Design Uni structure. Add a project-local visual verification script, introduce theme variables and static bitmap assets, then update reusable cards and the home/list screens that already exist. Leave backend/FastAdmin files and unrelated dirty worktree changes untouched.

**Tech Stack:** Uni-app, Vue 3 SFCs, Pinia, Wot Design Uni, SCSS, Node verification scripts, pnpm.

---

## Scope

This plan implements the approved frontend style on the first usable visual slice:

- Theme tokens and global surface styling.
- Static outdoor image assets for hero, activity, and campsite cards.
- `StatusTag`, `ActivityCard`, and `CampCard`.
- Home page, activity list page, camp list page, and tab/navigation colors.
- Local verification for style-specific files and markers.

It does not implement backend APIs, payments, chat, community feed, or full detail/form page redesigns.

## File Structure

- Create: `frontend/scripts/verify-youth-outdoor-style.mjs`
  - Checks that the style slice has required assets, tokens, component markers, page markers, and package script wiring.
- Create directory: `frontend/src/static/images/`
  - Stores project-bound bitmap assets referenced by mini-program pages.
- Create assets:
  - `frontend/src/static/images/camp-hero-youth.png`
  - `frontend/src/static/images/activity-forest-hike.png`
  - `frontend/src/static/images/camp-valley-pine.png`
- Modify: `frontend/package.json`
  - Adds `verify:style`.
- Modify: `frontend/src/styles/variables.scss`
  - Stores the B style palette while preserving existing variable names used elsewhere.
- Modify: `frontend/src/styles/global.scss`
  - Exposes CSS custom properties and common page/section styling.
- Modify: `frontend/src/components/StatusTag.vue`
  - Converts status chips to the selected youth outdoor visual language.
- Modify: `frontend/src/components/ActivityCard.vue`
  - Adds image, status, tag, leader, capacity, and price hierarchy.
- Modify: `frontend/src/components/CampCard.vue`
  - Adds image, feature, rating, and price hierarchy.
- Modify: `frontend/src/pages/index/index.vue`
  - Adds strong outdoor hero, two main actions, recommended activity, and recommended camp.
- Modify: `frontend/src/pages/activity/list.vue`
  - Uses richer activity card demo data.
- Modify: `frontend/src/pages/camp/list.vue`
  - Uses richer camp card demo data.
- Modify: `frontend/src/pages.json`
  - Updates navigation and tab colors to match the selected style.

## Before Starting

- Run `git status --short` from `/Users/chocky/Documents/露营小程序`.
- Confirm any dirty backend files are unrelated and do not edit them.
- Run frontend commands from `/Users/chocky/Documents/露营小程序/frontend`.
- If `node` or `pnpm` is missing from the shell PATH, use the bundled runtime:

```bash
export PATH="/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/chocky/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin:$PATH"
```

---

### Task 1: Add Style Verification Harness

**Files:**
- Create: `frontend/scripts/verify-youth-outdoor-style.mjs`
- Modify: `frontend/package.json`

- [ ] **Step 1: Write the failing verification script**

Create `frontend/scripts/verify-youth-outdoor-style.mjs`:

```js
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = fileURLToPath(new URL('..', import.meta.url))

function read(relativePath) {
  const absolutePath = path.join(frontendRoot, relativePath)
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Missing required file: ${relativePath}`)
  }
  return fs.readFileSync(absolutePath, 'utf8')
}

function assertIncludes(relativePath, markers) {
  const source = read(relativePath)
  for (const marker of markers) {
    if (!source.includes(marker)) {
      throw new Error(`${relativePath} is missing marker: ${marker}`)
    }
  }
}

function assertAsset(relativePath) {
  const absolutePath = path.join(frontendRoot, relativePath)
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Missing required image asset: ${relativePath}`)
  }
  const size = fs.statSync(absolutePath).size
  if (size < 10000) {
    throw new Error(`Image asset looks too small: ${relativePath}`)
  }
}

const packageJson = JSON.parse(read('package.json'))
if (packageJson.scripts?.['verify:style'] !== 'node scripts/verify-youth-outdoor-style.mjs') {
  throw new Error('package.json must define "verify:style": "node scripts/verify-youth-outdoor-style.mjs"')
}

assertIncludes('src/styles/variables.scss', ['$camp-lime', '$camp-orange', '$camp-sky', '$camp-ink'])
assertIncludes('src/styles/global.scss', ['--camp-lime', '--camp-orange', '.section-title'])
assertIncludes('src/components/StatusTag.vue', ['status-tag--success', 'var(--camp-lime)'])
assertIncludes('src/components/ActivityCard.vue', ['activity-card__tags', 'activity-card__price', 'leaderName'])
assertIncludes('src/components/CampCard.vue', ['camp-card__features', 'camp-card__rating', 'price'])
assertIncludes('src/pages/index/index.vue', ['home-hero__title', 'browseActivities', '找活动 · 找营地 · 找伙伴'])
assertIncludes('src/pages/activity/list.vue', ['activityItems', '森林轻徒步露营'])
assertIncludes('src/pages/camp/list.vue', ['campItems', '溪谷松林营地'])
assertIncludes('src/pages.json', ['#2F7D32', '#F5F7F2'])

assertAsset('src/static/images/camp-hero-youth.png')
assertAsset('src/static/images/activity-forest-hike.png')
assertAsset('src/static/images/camp-valley-pine.png')

console.log('Youth outdoor style verified.')
```

- [ ] **Step 2: Add the package script**

Modify `frontend/package.json` scripts to include `verify:style`:

```json
"scripts": {
  "dev:h5": "uni -p h5 --host 0.0.0.0",
  "build:h5": "uni build -p h5",
  "dev:mp-weixin": "uni -p mp-weixin",
  "build:mp-weixin": "uni build -p mp-weixin",
  "typecheck": "vue-tsc --noEmit",
  "verify:scaffold": "node scripts/verify-frontend-scaffold.mjs",
  "verify:style": "node scripts/verify-youth-outdoor-style.mjs"
}
```

- [ ] **Step 3: Run verification to confirm it fails for missing implementation**

Run:

```bash
pnpm verify:style
```

Expected: FAIL with a missing marker or missing image asset error.

- [ ] **Step 4: Commit the harness**

```bash
git add frontend/package.json frontend/scripts/verify-youth-outdoor-style.mjs
git commit -m "test: add frontend style verification"
```

---

### Task 2: Add Theme Tokens, Global Styling, And Static Assets

**Files:**
- Create: `frontend/src/static/images/camp-hero-youth.png`
- Create: `frontend/src/static/images/activity-forest-hike.png`
- Create: `frontend/src/static/images/camp-valley-pine.png`
- Modify: `frontend/src/styles/variables.scss`
- Modify: `frontend/src/styles/global.scss`
- Modify: `frontend/src/pages.json`

- [ ] **Step 1: Generate and save bitmap assets**

Create the directory:

```bash
mkdir -p frontend/src/static/images
```

Generate three project-bound bitmap assets with the built-in image generator, then copy the selected outputs into the target paths. Use these prompts:

`frontend/src/static/images/camp-hero-youth.png`

```text
Use case: photorealistic-natural
Asset type: mobile app homepage hero background
Primary request: a lively young outdoor camping scene in a pine forest clearing, three friends sitting near a large white tent and camping table, sunny weekend energy, suitable for a Chinese mini-program homepage hero
Style/medium: realistic lifestyle photography
Composition/framing: vertical 750 x 620 crop, subject on the right and lower half, clean darker forest area on the left for white headline text
Lighting/mood: bright morning sunlight, energetic, trustworthy
Color palette: pine green, clean white, fresh lime accents implied by gear, subtle sky blue
Constraints: no text, no watermark, no brand logos, not dark, not overly crowded
```

`frontend/src/static/images/activity-forest-hike.png`

```text
Use case: photorealistic-natural
Asset type: mobile app activity card thumbnail
Primary request: friends hiking toward a forest campsite with tents visible, light trekking camping activity, inviting for beginners
Style/medium: realistic outdoor photography
Composition/framing: 640 x 420 landscape crop, clear trail and people, readable at card size
Lighting/mood: fresh daylight, active and friendly
Color palette: forest green, warm sunlight, neutral gear, small orange accent
Constraints: no text, no watermark, no logos
```

`frontend/src/static/images/camp-valley-pine.png`

```text
Use case: photorealistic-natural
Asset type: mobile app campsite card thumbnail
Primary request: pine valley campsite with tarp, tent, stream, and picnic table, clean facilities feeling, suitable for campsite listing
Style/medium: realistic outdoor photography
Composition/framing: 640 x 420 landscape crop, campsite clearly visible, not too dark
Lighting/mood: calm sunny afternoon, natural and trustworthy
Color palette: pine green, sky blue, clean white tarp, warm wood
Constraints: no text, no watermark, no logos, no people close-up
```

- [ ] **Step 2: Replace theme variables**

Replace `frontend/src/styles/variables.scss` with:

```scss
$camp-bg: #f5f7f2;
$camp-surface: #ffffff;
$camp-surface-soft: #eef3ec;
$camp-text: #151a16;
$camp-muted: #73766f;
$camp-border: #dfe4dc;
$camp-green: #2f7d32;
$camp-green-deep: #195c2e;
$camp-lime: #8bdc1f;
$camp-orange: #f45d22;
$camp-sky: #2388ef;
$camp-danger: #c4513f;
$camp-ink: #111813;
$camp-shadow: 0 12rpx 36rpx rgba(15, 24, 19, 0.08);
$camp-radius: 8rpx;
$camp-radius-lg: 16rpx;
```

- [ ] **Step 3: Replace global styling**

Replace `frontend/src/styles/global.scss` with:

```scss
@use './variables.scss' as *;

page {
  --camp-bg: #{$camp-bg};
  --camp-surface: #{$camp-surface};
  --camp-surface-soft: #{$camp-surface-soft};
  --camp-text: #{$camp-text};
  --camp-muted: #{$camp-muted};
  --camp-border: #{$camp-border};
  --camp-green: #{$camp-green};
  --camp-green-deep: #{$camp-green-deep};
  --camp-lime: #{$camp-lime};
  --camp-orange: #{$camp-orange};
  --camp-sky: #{$camp-sky};
  --camp-danger: #{$camp-danger};
  --camp-ink: #{$camp-ink};
  --camp-shadow: #{$camp-shadow};
  --camp-radius: #{$camp-radius};
  --camp-radius-lg: #{$camp-radius-lg};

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

.page--flush {
  padding: 0;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 34rpx 0 20rpx;
  font-size: 36rpx;
  font-weight: 800;
  color: $camp-ink;
}

.section-title__action {
  font-size: 24rpx;
  font-weight: 500;
  color: $camp-muted;
}

.muted-text {
  color: $camp-muted;
}
```

- [ ] **Step 4: Update mini-program navigation colors**

In `frontend/src/pages.json`, update `globalStyle` and `tabBar` colors:

```json
"globalStyle": {
  "navigationBarTextStyle": "black",
  "navigationBarTitleText": "露营组队",
  "navigationBarBackgroundColor": "#F5F7F2",
  "backgroundColor": "#F5F7F2"
},
"tabBar": {
  "color": "#73766F",
  "selectedColor": "#2F7D32",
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
```

- [ ] **Step 5: Run style verification**

Run:

```bash
pnpm verify:style
```

Expected: FAIL because component/page markers are still missing, but asset and token errors should be gone.

- [ ] **Step 6: Commit theme and assets**

```bash
git add frontend/src/static/images frontend/src/styles/variables.scss frontend/src/styles/global.scss frontend/src/pages.json
git commit -m "style: add youth outdoor theme assets"
```

---

### Task 3: Restyle Reusable Cards And Status Tags

**Files:**
- Modify: `frontend/src/components/StatusTag.vue`
- Modify: `frontend/src/components/ActivityCard.vue`
- Modify: `frontend/src/components/CampCard.vue`

- [ ] **Step 1: Replace `StatusTag.vue`**

Replace `frontend/src/components/StatusTag.vue` with:

```vue
<template>
  <view class="status-tag" :class="toneClass">{{ label }}</view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
}>()

const toneClass = computed(() => `status-tag--${props.tone ?? 'neutral'}`)
</script>

<style scoped lang="scss">
.status-tag {
  display: inline-flex;
  align-items: center;
  height: 42rpx;
  padding: 0 18rpx;
  border-radius: var(--camp-radius);
  font-size: 22rpx;
  font-weight: 800;
  line-height: 1;
}

.status-tag--neutral {
  background: #edf0ea;
  color: var(--camp-muted);
}

.status-tag--success {
  background: var(--camp-green);
  color: #ffffff;
}

.status-tag--warning {
  background: rgba(139, 220, 31, 0.18);
  color: var(--camp-green-deep);
}

.status-tag--danger {
  background: #fde8df;
  color: var(--camp-danger);
}
</style>
```

- [ ] **Step 2: Replace `ActivityCard.vue`**

Replace `frontend/src/components/ActivityCard.vue` with:

```vue
<template>
  <view class="activity-card" @tap="$emit('select')">
    <view class="activity-card__media">
      <image class="activity-card__cover" :src="cover" mode="aspectFill" />
      <StatusTag class="activity-card__status" :label="statusLabel" tone="success" />
    </view>

    <view class="activity-card__body">
      <view class="activity-card__header">
        <text class="activity-card__title">{{ title }}</text>
        <text class="activity-card__price">¥{{ fee }}<text>/人</text></text>
      </view>

      <view class="activity-card__meta">
        <text>{{ address }}</text>
        <text>{{ joinedPeople }}/{{ maxPeople }} 人</text>
      </view>

      <text class="activity-card__date">{{ dateRange }}</text>

      <view v-if="tags.length > 0" class="activity-card__tags">
        <text v-for="tag in tags" :key="tag" class="activity-card__tag">{{ tag }}</text>
      </view>

      <view class="activity-card__footer">
        <text class="activity-card__leader">队长：{{ leaderName }}</text>
        <text class="activity-card__arrow">→</text>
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
    dateRange?: string
    leaderName?: string
    tags?: string[]
  }>(),
  {
    cover: '/static/images/activity-forest-hike.png',
    address: '集合地见详情',
    dateRange: '周末出发',
    leaderName: '山野行者',
    tags: () => []
  }
)
</script>

<style scoped lang="scss">
.activity-card {
  overflow: hidden;
  border-radius: var(--camp-radius-lg);
  background: var(--camp-surface);
  border: 1rpx solid var(--camp-border);
  box-shadow: var(--camp-shadow);
}

.activity-card__media {
  position: relative;
  height: 270rpx;
  background: var(--camp-surface-soft);
}

.activity-card__cover {
  width: 100%;
  height: 100%;
}

.activity-card__status {
  position: absolute;
  left: 18rpx;
  top: 18rpx;
}

.activity-card__body {
  padding: 24rpx;
}

.activity-card__header,
.activity-card__meta,
.activity-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18rpx;
}

.activity-card__title {
  flex: 1;
  color: var(--camp-ink);
  font-size: 34rpx;
  font-weight: 900;
  line-height: 1.25;
}

.activity-card__price {
  color: var(--camp-orange);
  font-size: 34rpx;
  font-weight: 900;
  white-space: nowrap;
}

.activity-card__price text {
  font-size: 22rpx;
  font-weight: 600;
}

.activity-card__meta,
.activity-card__date,
.activity-card__leader {
  color: var(--camp-muted);
  font-size: 24rpx;
}

.activity-card__meta {
  margin-top: 16rpx;
}

.activity-card__date {
  display: block;
  margin-top: 10rpx;
}

.activity-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  margin-top: 18rpx;
}

.activity-card__tag {
  padding: 8rpx 14rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface-soft);
  color: var(--camp-green-deep);
  font-size: 22rpx;
  font-weight: 600;
}

.activity-card__footer {
  margin-top: 22rpx;
  padding-top: 18rpx;
  border-top: 1rpx solid var(--camp-border);
}

.activity-card__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: var(--camp-ink);
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 800;
}
</style>
```

- [ ] **Step 3: Replace `CampCard.vue`**

Replace `frontend/src/components/CampCard.vue` with:

```vue
<template>
  <view class="camp-card" @tap="$emit('select')">
    <image class="camp-card__cover" :src="cover" mode="aspectFill" />

    <view class="camp-card__body">
      <view class="camp-card__header">
        <text class="camp-card__name">{{ name }}</text>
        <text class="camp-card__rating">★ {{ score }}</text>
      </view>

      <text class="camp-card__address">{{ address }}</text>

      <view v-if="features.length > 0" class="camp-card__features">
        <text v-for="feature in features" :key="feature" class="camp-card__feature">{{ feature }}</text>
      </view>

      <view class="camp-card__footer">
        <text class="camp-card__price">¥{{ price }} 起/晚</text>
        <text class="camp-card__arrow">→</text>
      </view>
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
    price?: string
    features?: string[]
  }>(),
  {
    cover: '/static/images/camp-valley-pine.png',
    address: '地址待完善',
    score: '5.0',
    price: '80',
    features: () => []
  }
)
</script>

<style scoped lang="scss">
.camp-card {
  display: flex;
  gap: 20rpx;
  padding: 18rpx;
  border-radius: var(--camp-radius-lg);
  background: var(--camp-surface);
  border: 1rpx solid var(--camp-border);
  box-shadow: var(--camp-shadow);
}

.camp-card__cover {
  flex-shrink: 0;
  width: 220rpx;
  height: 176rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface-soft);
}

.camp-card__body {
  flex: 1;
  min-width: 0;
}

.camp-card__header,
.camp-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14rpx;
}

.camp-card__name {
  flex: 1;
  color: var(--camp-ink);
  font-size: 31rpx;
  font-weight: 900;
  line-height: 1.25;
}

.camp-card__rating {
  color: var(--camp-orange);
  font-size: 24rpx;
  font-weight: 800;
  white-space: nowrap;
}

.camp-card__address {
  display: block;
  margin-top: 10rpx;
  color: var(--camp-muted);
  font-size: 24rpx;
}

.camp-card__features {
  display: flex;
  flex-wrap: wrap;
  gap: 8rpx;
  margin-top: 14rpx;
}

.camp-card__feature {
  padding: 6rpx 10rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface-soft);
  color: var(--camp-green-deep);
  font-size: 21rpx;
}

.camp-card__footer {
  margin-top: 14rpx;
}

.camp-card__price {
  color: var(--camp-green);
  font-size: 24rpx;
  font-weight: 800;
}

.camp-card__arrow {
  color: var(--camp-ink);
  font-size: 30rpx;
  font-weight: 900;
}
</style>
```

- [ ] **Step 4: Run style verification**

Run:

```bash
pnpm verify:style
```

Expected: FAIL because page markers are still missing; component errors should be gone.

- [ ] **Step 5: Commit reusable components**

```bash
git add frontend/src/components/StatusTag.vue frontend/src/components/ActivityCard.vue frontend/src/components/CampCard.vue
git commit -m "style: restyle camping frontend cards"
```

---

### Task 4: Apply The Style To Home And Listing Screens

**Files:**
- Modify: `frontend/src/pages/index/index.vue`
- Modify: `frontend/src/pages/activity/list.vue`
- Modify: `frontend/src/pages/camp/list.vue`

- [ ] **Step 1: Replace home page**

Replace `frontend/src/pages/index/index.vue` with:

```vue
<template>
  <view class="page page--flush home-page">
    <view class="home-hero">
      <view class="home-hero__overlay" />
      <view class="home-hero__content">
        <text class="home-hero__brand">露营组队</text>
        <text class="home-hero__title">周末去山野成团</text>
        <text class="home-hero__subtitle">找活动 · 找营地 · 找伙伴</text>
        <view class="home-hero__actions">
          <wd-button type="success" size="small" @click="goCreate">发布活动</wd-button>
          <wd-button plain size="small" @click="browseActivities">浏览活动</wd-button>
        </view>
      </view>
    </view>

    <view class="home-quick">
      <view class="home-quick__item" @tap="goCreate">
        <text class="home-quick__icon">△</text>
        <view>
          <text class="home-quick__title">发布活动</text>
          <text class="home-quick__meta">召集伙伴出发</text>
        </view>
      </view>
      <view class="home-quick__item" @tap="browseActivities">
        <text class="home-quick__icon home-quick__icon--blue">⌕</text>
        <view>
          <text class="home-quick__title">浏览活动</text>
          <text class="home-quick__meta">发现周末灵感</text>
        </view>
      </view>
    </view>

    <view class="home-content">
      <view class="section-title">
        <text>推荐活动</text>
        <text class="section-title__action" @tap="goActivityList">更多活动</text>
      </view>
      <ActivityCard v-bind="activity" @select="goActivityList" />

      <view class="section-title">
        <text>推荐营地</text>
        <text class="section-title__action" @tap="goCampList">更多营地</text>
      </view>
      <CampCard v-bind="camp" @select="goCampList" />
    </view>
  </view>
</template>

<script setup lang="ts">
import ActivityCard from '@/components/ActivityCard.vue'
import CampCard from '@/components/CampCard.vue'

const activity = {
  title: '森林轻徒步露营',
  statusLabel: '报名中',
  address: '杭州临安',
  joinedPeople: 8,
  maxPeople: 20,
  fee: '99',
  dateRange: '05.24 周六 - 05.25 周日',
  leaderName: '山野行者',
  tags: ['轻徒步', '新手友好', '自然风光']
}

const camp = {
  name: '溪谷松林营地',
  address: '湖州安吉',
  score: '4.8',
  price: '80',
  features: ['可过夜', '有水源', '卫生间', '可明火']
}

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function browseActivities() {
  uni.switchTab({ url: '/pages/activity/list' })
}

function goActivityList() {
  uni.switchTab({ url: '/pages/activity/list' })
}

function goCampList() {
  uni.switchTab({ url: '/pages/camp/list' })
}
</script>

<style scoped lang="scss">
.home-page {
  background: var(--camp-bg);
}

.home-hero {
  position: relative;
  min-height: 610rpx;
  padding: 54rpx 32rpx 118rpx;
  box-sizing: border-box;
  background-image: url('/static/images/camp-hero-youth.png');
  background-size: cover;
  background-position: center;
  color: #ffffff;
}

.home-hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, rgba(9, 18, 12, 0.74) 0%, rgba(9, 18, 12, 0.32) 54%, rgba(9, 18, 12, 0.08) 100%);
}

.home-hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.home-hero__brand,
.home-hero__title,
.home-hero__subtitle {
  display: block;
}

.home-hero__brand {
  font-size: 30rpx;
  font-weight: 900;
}

.home-hero__title {
  max-width: 520rpx;
  margin-top: 86rpx;
  font-size: 82rpx;
  line-height: 1.05;
  font-weight: 900;
  color: #ffffff;
}

.home-hero__title::first-letter {
  color: var(--camp-lime);
}

.home-hero__subtitle {
  margin-top: 20rpx;
  padding: 8rpx 14rpx;
  background: rgba(17, 24, 19, 0.52);
  font-size: 28rpx;
  font-weight: 700;
}

.home-hero__actions {
  display: flex;
  align-items: center;
  gap: 18rpx;
  margin-top: 34rpx;
}

.home-quick {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rpx;
  margin: -76rpx 28rpx 0;
  overflow: hidden;
  border-radius: var(--camp-radius-lg);
  background: var(--camp-border);
  box-shadow: var(--camp-shadow);
}

.home-quick__item {
  display: flex;
  align-items: center;
  gap: 18rpx;
  padding: 28rpx 24rpx;
  background: #ffffff;
}

.home-quick__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: var(--camp-green);
  color: #ffffff;
  font-size: 36rpx;
  font-weight: 900;
}

.home-quick__icon--blue {
  background: var(--camp-sky);
}

.home-quick__title,
.home-quick__meta {
  display: block;
}

.home-quick__title {
  color: var(--camp-ink);
  font-size: 30rpx;
  font-weight: 900;
}

.home-quick__meta {
  margin-top: 6rpx;
  color: var(--camp-muted);
  font-size: 22rpx;
}

.home-content {
  padding: 8rpx 24rpx 32rpx;
}
</style>
```

- [ ] **Step 2: Replace activity list page**

Replace `frontend/src/pages/activity/list.vue` with:

```vue
<template>
  <view class="page activity-list-page">
    <view class="activity-list-page__toolbar">
      <wd-search v-model="keyword" placeholder="搜索活动、地点" hide-cancel />
      <wd-button type="success" size="small" @click="goCreate">发布</wd-button>
    </view>

    <view class="activity-list-page__chips">
      <text class="activity-list-page__chip activity-list-page__chip--active">推荐</text>
      <text class="activity-list-page__chip">报名中</text>
      <text class="activity-list-page__chip">本周末</text>
    </view>

    <view class="activity-list-page__list">
      <ActivityCard v-for="item in activityItems" :key="item.title" v-bind="item" @select="goDetail" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ActivityCard from '@/components/ActivityCard.vue'

const keyword = ref('')

const activityItems = [
  {
    title: '森林轻徒步露营',
    statusLabel: '报名中',
    address: '杭州临安',
    joinedPeople: 8,
    maxPeople: 20,
    fee: '99',
    dateRange: '05.24 周六 - 05.25 周日',
    leaderName: '山野行者',
    tags: ['轻徒步', '新手友好', '自然风光']
  },
  {
    title: '湖畔星空烧烤局',
    statusLabel: '报名中',
    address: '杭州淳安',
    joinedPeople: 12,
    maxPeople: 16,
    fee: '128',
    dateRange: '05.31 周六 - 06.01 周日',
    leaderName: '阿森',
    tags: ['湖边', '烧烤', '可过夜']
  }
]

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
  margin-bottom: 20rpx;
}

.activity-list-page__toolbar :deep(.wd-search) {
  flex: 1;
}

.activity-list-page__chips {
  display: flex;
  gap: 14rpx;
  margin-bottom: 24rpx;
}

.activity-list-page__chip {
  padding: 10rpx 18rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface);
  color: var(--camp-muted);
  font-size: 24rpx;
  font-weight: 700;
}

.activity-list-page__chip--active {
  background: var(--camp-ink);
  color: #ffffff;
}

.activity-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}
</style>
```

- [ ] **Step 3: Replace camp list page**

Replace `frontend/src/pages/camp/list.vue` with:

```vue
<template>
  <view class="page camp-list-page">
    <wd-search v-model="keyword" placeholder="搜索营地、城市" hide-cancel />

    <view class="camp-list-page__chips">
      <text class="camp-list-page__chip camp-list-page__chip--active">优选营地</text>
      <text class="camp-list-page__chip">可过夜</text>
      <text class="camp-list-page__chip">有水源</text>
    </view>

    <view class="camp-list-page__list">
      <CampCard v-for="item in campItems" :key="item.name" v-bind="item" @select="goDetail" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CampCard from '@/components/CampCard.vue'

const keyword = ref('')

const campItems = [
  {
    name: '溪谷松林营地',
    address: '湖州安吉',
    score: '4.8',
    price: '80',
    features: ['可过夜', '有水源', '卫生间', '可明火']
  },
  {
    name: '湖畔星空营地',
    address: '杭州淳安',
    score: '4.7',
    price: '120',
    features: ['湖景', '停车场', '装备租借']
  }
]

function goDetail() {
  uni.navigateTo({ url: '/pages/camp/detail?id=1' })
}
</script>

<style scoped lang="scss">
.camp-list-page__chips {
  display: flex;
  gap: 14rpx;
  margin: 20rpx 0 24rpx;
}

.camp-list-page__chip {
  padding: 10rpx 18rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface);
  color: var(--camp-muted);
  font-size: 24rpx;
  font-weight: 700;
}

.camp-list-page__chip--active {
  background: var(--camp-green);
  color: #ffffff;
}

.camp-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}
</style>
```

- [ ] **Step 4: Run style verification**

Run:

```bash
pnpm verify:style
```

Expected: PASS with `Youth outdoor style verified.`

- [ ] **Step 5: Commit pages**

```bash
git add frontend/src/pages/index/index.vue frontend/src/pages/activity/list.vue frontend/src/pages/camp/list.vue
git commit -m "style: apply youth outdoor frontend screens"
```

---

### Task 5: Full Verification And Visual QA

**Files:**
- No planned file edits unless verification exposes a concrete issue.

- [ ] **Step 1: Run scaffold verification**

Run:

```bash
pnpm verify:scaffold
```

Expected: PASS with `Frontend scaffold verified.`

- [ ] **Step 2: Run style verification**

Run:

```bash
pnpm verify:style
```

Expected: PASS with `Youth outdoor style verified.`

- [ ] **Step 3: Run typecheck**

Run:

```bash
pnpm typecheck
```

Expected: PASS with exit code 0.

- [ ] **Step 4: Run H5 build**

Run:

```bash
pnpm build:h5
```

Expected: PASS with a generated `dist/build/h5` or Uni-app build success output.

- [ ] **Step 5: Start the H5 dev server for visual inspection**

Run:

```bash
pnpm dev:h5
```

Expected: local H5 dev server starts and prints a localhost URL.

- [ ] **Step 6: Inspect in browser**

Open the local H5 URL and verify:

- Home hero image renders and headline text is readable.
- Home quick actions fit in two columns.
- Activity card image, status, title, tags, capacity, leader, and price fit without overlap.
- Camp card image, rating, features, and price fit without overlap.
- Activity and camp list pages remain scannable.
- Bottom tab selected color is green.

- [ ] **Step 7: Fix only verified visual defects**

If a defect appears, edit the specific affected file, rerun:

```bash
pnpm verify:style
pnpm typecheck
pnpm build:h5
```

Expected: all PASS.

- [ ] **Step 8: Commit final fixes if needed**

If Step 7 changed files:

```bash
git add frontend
git commit -m "fix: polish youth outdoor frontend style"
```

---

## Plan Self-Review

- Spec coverage: The plan covers the approved B direction, color language, high-impact homepage, reusable activity/camp cards, tab colors, image assets, and the constraint that form/management pages stay outside this first style slice.
- Placeholder scan: No `TODO`, `TBD`, or "implement later" placeholders are present.
- Type consistency: The planned props match page usage: `tags`, `features`, `leaderName`, `price`, `dateRange`, `joinedPeople`, `maxPeople`, and `fee`.
- Scope check: This is one coherent frontend visual slice, not multiple independent subsystems.
