<template>
  <view class="page activity-list-page">
    <view class="activity-list-page__toolbar">
      <wd-search v-model="keyword" placeholder="搜索活动、地点" hide-cancel @search="resetAndLoad" @clear="resetAndLoad" />
      <wd-button type="success" size="small" @click="goCreate">发布</wd-button>
    </view>

    <view class="activity-list-page__filters">
      <view
        v-for="filter in statusFilters"
        :key="filter.label"
        class="activity-list-page__filter"
        :class="{ 'activity-list-page__filter--active': status === filter.value }"
        @tap="selectStatus(filter.value)"
      >
        <text>{{ filter.label }}</text>
      </view>
    </view>

    <ActivityCard
      v-for="activity in activities"
      :key="activity.id"
      :title="activity.title"
      :cover="activity.cover_image"
      :status-label="getStatusLabel(activity.status)"
      :address="activity.address"
      :joined-people="activity.joined_people"
      :max-people="activity.max_people"
      :fee="activity.fee"
      @select="goDetail(activity.id)"
    />

    <view v-if="loading" class="list-state">
      <text>加载中...</text>
    </view>
    <view v-else-if="!loading && activities.length === 0" class="empty-text">
      <text>{{ errorText || '暂无露营活动' }}</text>
    </view>
    <view v-else-if="finished" class="list-state">
      <text>没有更多活动了</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { ACTIVITY_STATUS_MAP } from '@/utils/constants'
import { getActivityList, type ActivitySummary } from '@/api/activity'
import ActivityCard from '@/components/ActivityCard.vue'

const keyword = ref('')
const status = ref<number | ''>(1)
const activities = ref<ActivitySummary[]>([])
const page = ref(1)
const pageSize = 10
const total = ref(0)
const loading = ref(false)
const finished = ref(false)
const errorText = ref('')

const statusFilters: Array<{ label: string; value: number | '' }> = [
  { label: '报名中', value: 1 },
  { label: '已满员', value: 2 },
  { label: '已结束', value: 3 },
  { label: '全部', value: '' }
]

function getStatusLabel(value: number) {
  return ACTIVITY_STATUS_MAP[value] || '未知状态'
}

async function loadActivities(mode: 'replace' | 'append' = 'replace') {
  if (loading.value || (mode === 'append' && finished.value)) {
    return
  }

  loading.value = true
  errorText.value = ''

  const nextPage = mode === 'append' ? page.value + 1 : 1

  try {
    const result = await getActivityList({
      page: nextPage,
      page_size: pageSize,
      keyword: keyword.value,
      status: status.value
    })

    activities.value = mode === 'append' ? [...activities.value, ...result.list] : result.list
    page.value = nextPage
    total.value = result.total
    finished.value = activities.value.length >= result.total
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '活动加载失败'
  } finally {
    loading.value = false
    uni.stopPullDownRefresh()
  }
}

function resetAndLoad() {
  page.value = 1
  finished.value = false
  void loadActivities('replace')
}

function selectStatus(nextStatus: number | '') {
  if (status.value === nextStatus) {
    return
  }

  status.value = nextStatus
  resetAndLoad()
}

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/activity/detail?id=${id}` })
}

onLoad(() => {
  resetAndLoad()
})

onPullDownRefresh(() => {
  resetAndLoad()
})

onReachBottom(() => {
  void loadActivities('append')
})
</script>

<style scoped lang="scss">
.activity-list-page {
  padding-bottom: 48rpx;
}

.activity-list-page__toolbar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.activity-list-page__toolbar :deep(.wd-search) {
  flex: 1;
}

.activity-list-page__filters {
  display: flex;
  gap: 14rpx;
  margin-bottom: 24rpx;
  overflow-x: auto;
}

.activity-list-page__filter {
  flex: 0 0 auto;
  padding: 12rpx 22rpx;
  border: 1rpx solid #d8d3c5;
  border-radius: 8rpx;
  color: #68685f;
  font-size: 24rpx;
  background: #ffffff;
}

.activity-list-page__filter--active {
  border-color: #2f6f4e;
  color: #2f6f4e;
  background: #e4f1e9;
  font-weight: 700;
}

.activity-list-page :deep(.activity-card) {
  margin-bottom: 20rpx;
}

.list-state,
.empty-text {
  padding: 48rpx 24rpx;
  text-align: center;
  color: #7b7b72;
  font-size: 26rpx;
}
</style>
