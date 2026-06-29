<template>
  <view class="page activity-detail-page">
    <view v-if="loading" class="detail-state">
      <text>加载中...</text>
    </view>

    <view v-else-if="errorText" class="detail-state">
      <text>{{ errorText }}</text>
      <wd-button type="success" size="small" @click="reload">重试</wd-button>
    </view>

    <view v-else-if="activity" class="activity-detail">
      <image v-if="activity.cover_image" class="activity-detail__cover" :src="activity.cover_image" mode="aspectFill" />
      <view v-else class="activity-detail__cover activity-detail__cover--fallback">
        <text>Camping</text>
      </view>

      <view class="activity-detail__header">
        <text class="activity-detail__title">{{ activity.title }}</text>
        <StatusTag :label="statusLabel" :tone="statusTone" />
      </view>

      <view class="activity-detail__stats">
        <view class="activity-detail__stat">
          <text class="activity-detail__stat-value">{{ activity.joined_people }}/{{ activity.max_people }}</text>
          <text class="activity-detail__stat-label">人数</text>
        </view>
        <view class="activity-detail__stat">
          <text class="activity-detail__stat-value">¥{{ activity.fee }}</text>
          <text class="activity-detail__stat-label">费用</text>
        </view>
        <view class="activity-detail__stat">
          <text class="activity-detail__stat-value">{{ activity.difficulty }}</text>
          <text class="activity-detail__stat-label">难度</text>
        </view>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">时间地点</text>
        <text class="detail-line">{{ formatTime(activity.start_time) }} - {{ formatTime(activity.end_time) }}</text>
        <text class="detail-line">{{ activity.address || '地点待定' }}</text>
        <text class="detail-line">集合：{{ activity.meeting_place || '待通知' }}</text>
        <text class="detail-line">截止：{{ formatTime(activity.apply_deadline) }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">队长与营地</text>
        <text class="detail-line">队长：{{ activity.leader.nickname }}{{ activity.leader.city ? ` · ${activity.leader.city}` : '' }}</text>
        <text class="detail-line">营地：{{ activity.camp_site?.name || '未关联营地' }}</text>
        <text class="detail-line" v-if="activity.camp_site?.address">营地地址：{{ activity.camp_site.address }}</text>
        <text class="detail-line" v-if="activity.camp_site?.phone">电话：{{ activity.camp_site.phone }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">活动说明</text>
        <text class="detail-copy">{{ activity.content || '队长还没有填写活动说明' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">适合人群</text>
        <text class="detail-copy">{{ activity.suitable_people || '不限' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">装备要求</text>
        <text class="detail-copy">{{ activity.equipment || '按队长通知准备' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">报名方式</text>
        <text class="detail-line">{{ activity.audit_mode === 'auto' ? '自动通过' : '队长审核' }}</text>
        <text class="detail-line" v-if="activity.apply_status !== null">状态：{{ getApplyStatusLabel(activity.apply_status) }}</text>
      </view>

      <view class="activity-detail__footer">
        <wd-button block type="success" :disabled="!canApply" @click="goApply">{{ applyButtonText }}</wd-button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { ACTIVITY_STATUS_MAP, APPLY_STATUS_MAP } from '@/utils/constants'
import { getActivityDetail, type ActivityApplyStatus, type ActivityDetail } from '@/api/activity'
import StatusTag from '@/components/StatusTag.vue'

const activity = ref<ActivityDetail | null>(null)
const activityId = ref(0)
const loading = ref(false)
const errorText = ref('')

const statusLabel = computed(() => {
  return activity.value ? ACTIVITY_STATUS_MAP[activity.value.status] || '未知状态' : ''
})

const statusTone = computed<'neutral' | 'success' | 'warning' | 'danger'>(() => {
  if (!activity.value) {
    return 'neutral'
  }

  if (activity.value.status === 1) {
    return 'success'
  }

  if (activity.value.status === 2) {
    return 'warning'
  }

  if (activity.value.status === 4 || activity.value.status === 5) {
    return 'danger'
  }

  return 'neutral'
})

const canApply = computed(() => {
  if (!activity.value) {
    return false
  }

  const isOpen = activity.value.status === 1
  const hasCapacity = activity.value.joined_people < activity.value.max_people
  const hasActiveApply = activity.value.apply_status === 0 || activity.value.apply_status === 1

  return isOpen && hasCapacity && !hasActiveApply
})

const applyButtonText = computed(() => {
  if (!activity.value) {
    return '加载中'
  }

  if (activity.value.apply_status === 0) {
    return '报名待审核'
  }

  if (activity.value.apply_status === 1) {
    return '已报名'
  }

  if (activity.value.status === 2 || activity.value.joined_people >= activity.value.max_people) {
    return '已满员'
  }

  if (activity.value.status !== 1) {
    return statusLabel.value
  }

  return '立即报名'
})

function getApplyStatusLabel(status: ActivityApplyStatus) {
  return status === null ? '未报名' : APPLY_STATUS_MAP[status] || '未知状态'
}

function formatTime(timestamp?: number) {
  if (!timestamp) {
    return '待定'
  }

  const date = new Date(timestamp * 1000)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')

  return `${month}月${day}日 ${hour}:${minute}`
}

async function loadDetail(id: number) {
  if (!id) {
    errorText.value = '活动不存在'
    return
  }

  loading.value = true
  errorText.value = ''

  try {
    activity.value = await getActivityDetail(id)
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '活动加载失败'
  } finally {
    loading.value = false
  }
}

function reload() {
  void loadDetail(activityId.value)
}

function goApply() {
  if (!activity.value || !canApply.value) {
    return
  }

  uni.navigateTo({ url: `/pages/activity/apply?id=${activity.value.id}` })
}

onLoad((query) => {
  const id = Number(query?.id || 0)
  activityId.value = id
  void loadDetail(id)
})
</script>

<style scoped lang="scss">
.activity-detail-page {
  padding-bottom: 128rpx;
}

.detail-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;
  padding: 96rpx 24rpx;
  color: #7b7b72;
  font-size: 28rpx;
}

.activity-detail__cover {
  width: 100%;
  height: 360rpx;
  border-radius: 8rpx;
  background: #dfe7dc;
}

.activity-detail__cover--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dfe7dc 0%, #f2b84b 100%);
  color: #2f6f4e;
  font-size: 38rpx;
  font-weight: 800;
}

.activity-detail__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20rpx;
  margin: 28rpx 0 20rpx;
}

.activity-detail__title {
  flex: 1;
  color: #20251f;
  font-size: 42rpx;
  font-weight: 800;
  line-height: 1.35;
}

.activity-detail__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
  margin-bottom: 26rpx;
}

.activity-detail__stat {
  padding: 20rpx 16rpx;
  border: 1rpx solid #e4e0d4;
  border-radius: 8rpx;
  background: #ffffff;
}

.activity-detail__stat-value,
.activity-detail__stat-label {
  display: block;
  text-align: center;
}

.activity-detail__stat-value {
  color: #2f6f4e;
  font-size: 30rpx;
  font-weight: 800;
}

.activity-detail__stat-label {
  margin-top: 8rpx;
  color: #7b7b72;
  font-size: 22rpx;
}

.detail-section {
  padding: 26rpx 0;
  border-top: 1rpx solid #e4e0d4;
}

.detail-section__title {
  display: block;
  margin-bottom: 14rpx;
  color: #20251f;
  font-size: 30rpx;
  font-weight: 800;
}

.detail-line,
.detail-copy {
  display: block;
  color: #57584f;
  font-size: 26rpx;
  line-height: 1.65;
}

.activity-detail__footer {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 18rpx 24rpx calc(18rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #e4e0d4;
  background: #f7f4ed;
}
</style>
