<template>
  <view class="page camp-list-page">
    <wd-search v-model="keyword" placeholder="搜索营地、城市" hide-cancel />

    <view class="camp-list-page__chips">
      <text class="camp-list-page__chip camp-list-page__chip--active">优选营地</text>
      <text class="camp-list-page__chip">可过夜</text>
      <text class="camp-list-page__chip">有水源</text>
    </view>

    <view class="camp-list-page__list">
      <CampCard
        v-for="item in campItems"
        :key="item.id"
        v-bind="item"
        @select="goDetail(item.id)"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CampCard from '@/components/CampCard.vue'

const keyword = ref('')

const campItems = [
  {
    id: 1,
    name: '溪谷松林营地',
    address: '湖州安吉溪谷自然营地',
    score: '4.9',
    price: '168',
    features: ['可过夜', '近水源', '烧烤区']
  },
  {
    id: 2,
    name: '湖畔星空营地',
    address: '杭州淳安千岛湖湖畔',
    score: '4.7',
    price: '198',
    features: ['星空位', '热水淋浴', '可租装备']
  }
]

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/camp/detail?id=${id}` })
}
</script>

<style scoped lang="scss">
.camp-list-page {
  background: var(--camp-bg);
}

.camp-list-page :deep(.wd-search) {
  margin-bottom: 20rpx;
}

.camp-list-page__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
  margin-bottom: 24rpx;
}

.camp-list-page__chip {
  padding: 12rpx 20rpx;
  border: 1rpx solid var(--camp-border);
  border-radius: var(--camp-radius);
  background: var(--camp-surface);
  color: var(--camp-muted);
  font-size: 24rpx;
  font-weight: 800;
  line-height: 1;
}

.camp-list-page__chip--active {
  border-color: rgba(139, 220, 31, 0.8);
  background: var(--camp-lime);
  color: var(--camp-ink);
}

.camp-list-page__list {
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}
</style>
