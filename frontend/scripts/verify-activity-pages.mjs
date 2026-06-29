import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = fileURLToPath(new URL('..', import.meta.url))

function read(file) {
  return fs.readFileSync(path.join(frontendRoot, file), 'utf8')
}

function assertIncludes(file, content, snippets) {
  const missing = snippets.filter((snippet) => !content.includes(snippet))

  if (missing.length > 0) {
    console.error(`${file} is missing expected activity page behavior:\n${missing.join('\n')}`)
    process.exit(1)
  }
}

const requiredFiles = [
  'src/utils/request.ts',
  'src/api/activity.ts',
  'src/api/activity.mock.ts',
  'src/pages/activity/list.vue',
  'src/pages/activity/detail.vue'
]

const missingFiles = requiredFiles.filter((file) => !fs.existsSync(path.join(frontendRoot, file)))

if (missingFiles.length > 0) {
  console.error(`Missing activity page files:\n${missingFiles.join('\n')}`)
  process.exit(1)
}

const packageJson = JSON.parse(read('package.json'))
if (!packageJson.scripts?.['verify:activity-pages']) {
  console.error('frontend/package.json is missing verify:activity-pages script.')
  process.exit(1)
}

const request = read('src/utils/request.ts')
assertIncludes('src/utils/request.ts', request, ['silent?: boolean', '!options.silent'])

const api = read('src/api/activity.ts')
assertIncludes('src/api/activity.ts', api, [
  'ActivityListQuery',
  'ActivityDetail',
  'getMockActivityList',
  'getMockActivityDetail',
  'withActivityMockFallback',
  'console.info',
  'silent: true',
  'apply_status',
  'is_favorite'
])

const mock = read('src/api/activity.mock.ts')
assertIncludes('src/api/activity.mock.ts', mock, [
  'MOCK_ACTIVITIES',
  'getMockActivityList',
  'getMockActivityDetail',
  'keyword',
  'page_size'
])

const listPage = read('src/pages/activity/list.vue')
assertIncludes('src/pages/activity/list.vue', listPage, [
  'onLoad',
  'onPullDownRefresh',
  'onReachBottom',
  'loadActivities',
  'resetAndLoad',
  'activities',
  'v-for="activity in activities"',
  'goDetail(activity.id)',
  'statusFilters',
  'finished',
  'empty-text'
])

const detailPage = read('src/pages/activity/detail.vue')
assertIncludes('src/pages/activity/detail.vue', detailPage, [
  'onLoad',
  'getActivityDetail',
  'activity',
  'statusLabel',
  'applyButtonText',
  'canApply',
  'goApply',
  'meeting_place',
  'equipment',
  'suitable_people',
  'leader',
  'camp_site'
])

console.log('Activity pages verified.')
