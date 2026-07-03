<template>
  <view class="page page--flush home-page">
    <view class="home-hero">
      <view class="home-hero__overlay" />
      <view class="home-hero__content">
        <text class="home-hero__brand">山野周末社</text>
        <text class="home-hero__title">周末去山野成团</text>
        <text class="home-hero__subtitle">找活动 · 找营地 · 找伙伴</text>
        <view class="home-hero__actions">
          <wd-button type="success" size="small" @click="goCreate">发起活动</wd-button>
          <wd-button plain size="small" @click="browseActivities">浏览活动</wd-button>
        </view>
      </view>
    </view>

    <view class="home-content">
      <view class="home-quick">
        <view class="home-quick__item home-quick__item--create" @tap="goCreate">
          <text class="home-quick__label">发布活动</text>
          <text class="home-quick__hint">召集周末同行</text>
        </view>
        <view class="home-quick__item home-quick__item--browse" @tap="browseActivities">
          <text class="home-quick__label">浏览活动</text>
          <text class="home-quick__hint">加入山野计划</text>
        </view>
      </view>

      <view class="section-title">
        <text>推荐活动</text>
        <text class="section-title__action" @tap="goActivityList">全部</text>
      </view>
      <ActivityCard v-bind="activity" @select="goActivityList" />

      <view class="section-title">
        <text>推荐营地</text>
        <text class="section-title__action" @tap="goCampList">全部</text>
      </view>
      <CampCard v-bind="camp" @select="goCampList" />
    </view>
  </view>
</template>

<script setup lang="ts">
import ActivityCard from '@/components/ActivityCard.vue'
import CampCard from '@/components/CampCard.vue'

const activity = {
  title: '森林轻徒步露营',
  statusLabel: '报名中',
  address: '杭州临安青山湖集合',
  joinedPeople: 12,
  maxPeople: 18,
  fee: '99.00',
  dateRange: '07.06 周六 09:00-17:30',
  leaderName: '阿野',
  tags: ['轻徒步', '露营体验', '新手友好']
}

const camp = {
  name: '溪谷松林营地',
  address: '湖州安吉溪谷自然营地',
  score: '4.9',
  price: '168',
  features: ['可过夜', '近水源', '烧烤区']
}

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}

function browseActivities() {
  uni.switchTab({ url: '/pages/activity/list' })
}

function goActivityList() {
  uni.switchTab({ url: '/pages/activity/list' })
}

function goCampList() {
  uni.switchTab({ url: '/pages/camp/list' })
}
</script>

<style scoped lang="scss">
.home-page {
  --home-side: 28rpx;
  --home-hero-height: 650rpx;
  --home-hero-radius: 0 0 40rpx 40rpx;
  min-height: 100vh;
  background: var(--camp-bg);
}

.home-hero {
  position: relative;
  min-height: var(--home-hero-height);
  overflow: hidden;
  border-radius: var(--home-hero-radius);
  background-image: url('/static/images/camp-hero-youth.png');
  background-position: center;
  background-size: cover;
  color: #ffffff;
}

.home-hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(17, 24, 19, 0.12) 0%, rgba(17, 24, 19, 0.42) 44%, rgba(17, 24, 19, 0.82) 100%),
    linear-gradient(90deg, rgba(25, 92, 46, 0.56), rgba(244, 93, 34, 0.12));
}

.home-hero__content {
  position: absolute;
  right: var(--home-side);
  bottom: 46rpx;
  left: var(--home-side);
  z-index: 1;
}

.home-hero__brand,
.home-hero__title,
.home-hero__subtitle {
  display: block;
}

.home-hero__brand {
  margin-bottom: 18rpx;
  color: var(--camp-lime);
  font-size: 24rpx;
  font-weight: 900;
  letter-spacing: 0;
}

.home-hero__title {
  max-width: 620rpx;
  font-size: 58rpx;
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1.08;
}

.home-hero__subtitle {
  margin-top: 20rpx;
  color: rgba(255, 255, 255, 0.9);
  font-size: 28rpx;
  font-weight: 700;
  line-height: 1.45;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 18rpx;
  margin-top: 34rpx;
}

.home-hero__actions :deep(.wd-button) {
  min-width: 184rpx;
  border-radius: var(--camp-radius);
  font-weight: 800;
}

.home-content {
  padding: 28rpx var(--home-side) 48rpx;
}

.home-quick {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18rpx;
}

.home-quick__item {
  min-height: 144rpx;
  padding: 24rpx;
  border: 1rpx solid var(--camp-border);
  border-radius: var(--camp-radius-lg);
  background: var(--camp-surface);
  box-shadow: var(--camp-shadow);
  box-sizing: border-box;
}

.home-quick__item--create {
  border-color: rgba(139, 220, 31, 0.45);
  background: linear-gradient(135deg, rgba(139, 220, 31, 0.22), #ffffff 72%);
}

.home-quick__item--browse {
  border-color: rgba(35, 136, 239, 0.26);
  background: linear-gradient(135deg, rgba(35, 136, 239, 0.15), #ffffff 74%);
}

.home-quick__label,
.home-quick__hint {
  display: block;
}

.home-quick__label {
  color: var(--camp-ink);
  font-size: 30rpx;
  font-weight: 900;
  line-height: 1.25;
}

.home-quick__hint {
  margin-top: 12rpx;
  color: var(--camp-muted);
  font-size: 23rpx;
  line-height: 1.35;
}
</style>
