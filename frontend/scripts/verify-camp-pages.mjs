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
    console.error(`${file} is missing expected camp page behavior:\n${missing.join('\n')}`)
    process.exit(1)
  }
}

const requiredFiles = [
  'src/api/camp.ts',
  'src/api/camp.mock.ts',
  'src/pages/camp/list.vue',
  'src/pages/camp/detail.vue'
]

const missingFiles = requiredFiles.filter((file) => !fs.existsSync(path.join(frontendRoot, file)))

if (missingFiles.length > 0) {
  console.error(`Missing camp page files:\n${missingFiles.join('\n')}`)
  process.exit(1)
}

const packageJson = JSON.parse(read('package.json'))
if (!packageJson.scripts?.['verify:camp-pages']) {
  console.error('frontend/package.json is missing verify:camp-pages script.')
  process.exit(1)
}

const api = read('src/api/camp.ts')
assertIncludes('src/api/camp.ts', api, [
  'CampListQuery',
  'CampDetail',
  'getMockCampList',
  'getMockCampDetail',
  'withCampMockFallback',
  'silent: true',
  'parking_info',
  'price_desc',
  'open_time'
])

const mock = read('src/api/camp.mock.ts')
assertIncludes('src/api/camp.mock.ts', mock, [
  'MOCK_CAMPS',
  'getMockCampList',
  'getMockCampDetail',
  'keyword',
  'camp_type',
  'page_size'
])

const listPage = read('src/pages/camp/list.vue')
assertIncludes('src/pages/camp/list.vue', listPage, [
  'onLoad',
  'onPullDownRefresh',
  'onReachBottom',
  'loadCamps',
  'resetAndLoad',
  'camps',
  'v-for="camp in camps"',
  'goDetail(camp.id)',
  'typeFilters',
  'finished',
  'empty-text'
])

const detailPage = read('src/pages/camp/detail.vue')
assertIncludes('src/pages/camp/detail.vue', detailPage, [
  'onLoad',
  'getCampDetail',
  'camp',
  'goMap',
  'uni.openLocation',
  'parking_info',
  'price_desc',
  'open_time',
  'phone',
  'facilities',
  'camp_type'
])

console.log('Camp pages verified.')
