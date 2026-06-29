<template>
  <view class="page camp-list-page">
    <wd-search v-model="keyword" placeholder="搜索营地、城市" hide-cancel />

    <view class="camp-list-page__list">
      <CampCard name="溪谷松林营地" address="湖州安吉" score="4.8" @select="goDetail" />
      <CampCard name="湖畔星空营地" address="杭州淳安" score="4.7" @select="goDetail" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CampCard from '@/components/CampCard.vue'

const keyword = ref('')

function goDetail() {
  uni.navigateTo({ url: '/pages/camp/detail?id=1' })
}
</script>

<style scoped lang="scss">
.camp-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
  margin-top: 24rpx;
}
</style>
