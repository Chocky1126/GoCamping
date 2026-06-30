<template>
  <view class="page camp-list-page">
    <wd-search v-model="keyword" placeholder="搜索营地、城市" hide-cancel @search="resetAndLoad" @clear="resetAndLoad" />

    <view class="camp-list-page__filters">
      <view
        v-for="filter in typeFilters"
        :key="filter.label"
        class="camp-list-page__filter"
        :class="{ 'camp-list-page__filter--active': campType === filter.value }"
        @tap="selectType(filter.value)"
      >
        <text>{{ filter.label }}</text>
      </view>
    </view>

    <view class="camp-list-page__list">
      <CampCard
        v-for="camp in camps"
        :key="camp.id"
        :name="camp.name"
        :cover="camp.cover_image"
        :address="camp.address"
        :score="camp.score"
        @select="goDetail(camp.id)"
      />
    </view>

    <view v-if="loading" class="list-state">
      <text>加载中...</text>
    </view>
    <view v-else-if="!loading && camps.length === 0" class="empty-text">
      <text>{{ errorText || '暂无营地' }}</text>
    </view>
    <view v-else-if="finished" class="list-state">
      <text>没有更多营地了</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { getCampList, type CampSummary } from '@/api/camp'
import CampCard from '@/components/CampCard.vue'

const keyword = ref('')
const campType = ref('')
const camps = ref<CampSummary[]>([])
const page = ref(1)
const pageSize = 10
const total = ref(0)
const loading = ref(false)
const finished = ref(false)
const errorText = ref('')

const typeFilters = [
  { label: '全部', value: '' },
  { label: '森林', value: '森林' },
  { label: '湖畔', value: '湖畔' },
  { label: '亲子', value: '亲子' }
]

async function loadCamps(mode: 'replace' | 'append' = 'replace') {
  if (loading.value || (mode === 'append' && finished.value)) {
    return
  }

  loading.value = true
  errorText.value = ''

  const nextPage = mode === 'append' ? page.value + 1 : 1

  try {
    const result = await getCampList({
      page: nextPage,
      page_size: pageSize,
      keyword: keyword.value,
      camp_type: campType.value
    })

    camps.value = mode === 'append' ? [...camps.value, ...result.list] : result.list
    page.value = nextPage
    total.value = result.total
    finished.value = camps.value.length >= result.total
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '营地加载失败'
  } finally {
    loading.value = false
    uni.stopPullDownRefresh()
  }
}

function resetAndLoad() {
  page.value = 1
  finished.value = false
  void loadCamps('replace')
}

function selectType(nextType: string) {
  if (campType.value === nextType) {
    return
  }

  campType.value = nextType
  resetAndLoad()
}

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/camp/detail?id=${id}` })
}

onLoad(() => {
  resetAndLoad()
})

onPullDownRefresh(() => {
  resetAndLoad()
})

onReachBottom(() => {
  void loadCamps('append')
})
</script>

<style scoped lang="scss">
.camp-list-page {
  padding-bottom: 48rpx;
}

.camp-list-page__filters {
  display: flex;
  gap: 14rpx;
  margin: 20rpx 0 24rpx;
  overflow-x: auto;
}

.camp-list-page__filter {
  flex: 0 0 auto;
  padding: 12rpx 22rpx;
  border: 1rpx solid #d8d3c5;
  border-radius: 8rpx;
  color: #68685f;
  font-size: 24rpx;
  background: #ffffff;
}

.camp-list-page__filter--active {
  border-color: #2f6f4e;
  color: #2f6f4e;
  background: #e4f1e9;
  font-weight: 700;
}

.camp-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

.list-state,
.empty-text {
  padding: 48rpx 24rpx;
  text-align: center;
  color: #7b7b72;
  font-size: 26rpx;
}
</style>
