<template>
  <view class="page profile-page">
    <view class="profile-card">
      <view class="profile-card__avatar">{{ avatarText }}</view>
      <view class="profile-card__body">
        <text class="profile-card__name">{{ userStore.profile?.nickname || '未登录' }}</text>
        <text class="profile-card__meta">{{ userStore.isLoggedIn ? '已登录' : '登录后可报名和发布活动' }}</text>
      </view>
      <wd-button v-if="!userStore.isLoggedIn" type="success" size="small" @click="goLogin">登录</wd-button>
      <wd-button v-else plain size="small" @click="userStore.logout">退出</wd-button>
    </view>

    <view class="profile-actions">
      <view class="profile-actions__item" @tap="goTeam">我的组队</view>
      <view class="profile-actions__item" @tap="goCreate">发布活动</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const avatarText = computed(() => userStore.profile?.nickname?.slice(0, 1) || '露')

function goLogin() {
  uni.navigateTo({ url: '/pages/user/login' })
}

function goTeam() {
  uni.navigateTo({ url: '/pages/team/my' })
}

function goCreate() {
  uni.navigateTo({ url: '/pages/activity/create' })
}
</script>

<style scoped lang="scss">
.profile-card {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 28rpx;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.profile-card__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
  background: #e4f1e9;
  color: #2f6f4e;
  font-size: 36rpx;
  font-weight: 800;
}

.profile-card__body {
  flex: 1;
}

.profile-card__name,
.profile-card__meta {
  display: block;
}

.profile-card__name {
  font-size: 34rpx;
  font-weight: 700;
  color: #20251f;
}

.profile-card__meta {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #7b7b72;
}

.profile-actions {
  margin-top: 24rpx;
  overflow: hidden;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.profile-actions__item {
  padding: 28rpx;
  font-size: 30rpx;
  color: #20251f;
  border-bottom: 1rpx solid #e4e0d4;
}

.profile-actions__item:last-child {
  border-bottom: none;
}
</style>
