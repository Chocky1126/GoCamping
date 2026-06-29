<template>
  <view class="camp-card" @tap="$emit('select')">
    <image v-if="cover" class="camp-card__cover" :src="cover" mode="aspectFill" />
    <view v-else class="camp-card__cover camp-card__cover--fallback">
      <text>Camp</text>
    </view>
    <view class="camp-card__body">
      <text class="camp-card__name">{{ name }}</text>
      <text class="camp-card__address">{{ address }}</text>
      <text class="camp-card__score">推荐 {{ score }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
defineEmits<{
  select: []
}>()

withDefaults(
  defineProps<{
    name: string
    cover?: string
    address?: string
    score?: string
  }>(),
  {
    cover: '',
    address: '地址待完善',
    score: '5.0'
  }
)
</script>

<style scoped lang="scss">
.camp-card {
  display: flex;
  gap: 18rpx;
  padding: 18rpx;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.camp-card__cover {
  width: 180rpx;
  height: 140rpx;
  border-radius: 6rpx;
  background: #dfe7dc;
}

.camp-card__cover--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dfe7dc 0%, #e4f1e9 100%);
  color: #2f6f4e;
  font-size: 26rpx;
  font-weight: 800;
}

.camp-card__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10rpx;
}

.camp-card__name {
  font-size: 30rpx;
  font-weight: 700;
  color: #20251f;
}

.camp-card__address,
.camp-card__score {
  font-size: 24rpx;
  color: #7b7b72;
}
</style>
