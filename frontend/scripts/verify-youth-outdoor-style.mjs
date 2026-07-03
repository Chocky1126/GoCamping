import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = fileURLToPath(new URL('..', import.meta.url))

function resolve(relativePath) {
  return path.join(frontendRoot, relativePath)
}

function read(relativePath) {
  const filePath = resolve(relativePath)

  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required file: ${relativePath}`)
  }

  return fs.readFileSync(filePath, 'utf8')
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
  const filePath = resolve(relativePath)

  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required image asset: ${relativePath}`)
  }

  if (fs.statSync(filePath).size < 10000) {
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
