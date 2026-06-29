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
</style>
