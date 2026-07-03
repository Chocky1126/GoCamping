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
      <ActivityCard
        v-for="item in activityItems"
        :key="item.id"
        v-bind="item"
        @select="goDetail(item.id)"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ActivityCard from '@/components/ActivityCard.vue'

const keyword = ref('')

const activityItems = [
  {
    id: 1,
    title: '森林轻徒步露营',
    statusLabel: '报名中',
    address: '杭州临安青山湖集合',
    joinedPeople: 12,
    maxPeople: 18,
    fee: '99.00',
    dateRange: '07.04 周六 09:00-17:30',
    leaderName: '阿野',
    tags: ['轻徒步', '露营体验', '新手友好']
  },
  {
    id: 2,
    title: '湖畔日落营火会',
    statusLabel: '报名中',
    address: '杭州淳安千岛湖营地',
    joinedPeople: 16,
    maxPeople: 24,
    fee: '128.00',
    dateRange: '07.05 周日 15:00-21:00',
    leaderName: '小满',
    tags: ['日落', '营火', '拍照友好']
  }
]

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/activity/detail?id=${id}` })
}
</script>

<style scoped lang="scss">
.activity-list-page {
  background: var(--camp-bg);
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

.activity-list-page__toolbar :deep(.wd-button) {
  flex-shrink: 0;
  border-radius: var(--camp-radius);
  font-weight: 800;
}

.activity-list-page__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
  margin-bottom: 24rpx;
}

.activity-list-page__chip {
  padding: 12rpx 20rpx;
  border: 1rpx solid var(--camp-border);
  border-radius: var(--camp-radius);
  background: var(--camp-surface);
  color: var(--camp-muted);
  font-size: 24rpx;
  font-weight: 800;
  line-height: 1;
}

.activity-list-page__chip--active {
  border-color: rgba(139, 220, 31, 0.8);
  background: var(--camp-lime);
  color: var(--camp-ink);
}

.activity-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}
</style>
