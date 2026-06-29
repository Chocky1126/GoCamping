<template>
  <view class="page login-page">
    <view class="section-title">
      <text>登录</text>
    </view>
    <text class="muted-text">开发环境支持 mock 登录，正式环境接入微信登录。</text>
    <wd-button custom-class="login-page__button" type="success" block @click="login">Mock 登录</wd-button>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

async function login() {
  await userStore.mockLogin()
  uni.switchTab({ url: '/pages/user/profile' })
}
</script>

<style scoped lang="scss">
.login-page__button {
  margin-top: 32rpx;
}
</style>
