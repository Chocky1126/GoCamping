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
