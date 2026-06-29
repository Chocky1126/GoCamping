<template>
  <view class="page home-page">
    <view class="home-hero">
      <text class="home-hero__title">周末去山野成团</text>
      <text class="home-hero__subtitle">发布露营活动、找队友、看营地，一条链路先跑通。</text>
      <wd-button type="success" size="small" @click="goCreate">发布活动</wd-button>
    </view>

    <view class="section-title">
      <text>推荐活动</text>
      <text class="muted-text" @tap="goActivityList">全部</text>
    </view>
    <ActivityCard
      title="森林轻徒步露营"
      status-label="报名中"
      address="杭州临安"
      :joined-people="8"
      :max-people="20"
      fee="99.00"
      @select="goActivityList"
    />

    <view class="section-title">
      <text>推荐营地</text>
      <text class="muted-text" @tap="goCampList">全部</text>
    </view>
    <CampCard name="溪谷松林营地" address="湖州安吉" score="4.8" @select="goCampList" />
  </view>
</template>

<script setup lang="ts">
import ActivityCard from '@/components/ActivityCard.vue'
import CampCard from '@/components/CampCard.vue'

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function goActivityList() {
  uni.switchTab({ url: '/pages/activity/list' })
}

function goCampList() {
  uni.switchTab({ url: '/pages/camp/list' })
}
</script>

<style scoped lang="scss">
.home-hero {
  padding: 36rpx;
  border-radius: 8rpx;
  background: #2f6f4e;
  color: #ffffff;
}

.home-hero__title,
.home-hero__subtitle {
  display: block;
}

.home-hero__title {
  font-size: 42rpx;
  font-weight: 800;
}

.home-hero__subtitle {
  margin: 16rpx 0 24rpx;
  font-size: 26rpx;
  line-height: 1.55;
}
</style>
