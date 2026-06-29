<template>
  <view class="activity-card" @tap="$emit('select')">
    <image v-if="cover" class="activity-card__cover" :src="cover" mode="aspectFill" />
    <view v-else class="activity-card__cover activity-card__cover--fallback">
      <text>Camping</text>
    </view>
    <view class="activity-card__body">
      <view class="activity-card__header">
        <text class="activity-card__title">{{ title }}</text>
        <StatusTag :label="statusLabel" tone="success" />
      </view>
      <text class="activity-card__meta">{{ address }}</text>
      <view class="activity-card__footer">
        <text>{{ joinedPeople }}/{{ maxPeople }} 人</text>
        <text>¥{{ fee }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import StatusTag from './StatusTag.vue'

defineEmits<{
  select: []
}>()

withDefaults(
  defineProps<{
    title: string
    cover?: string
    statusLabel: string
    address?: string
    joinedPeople: number
    maxPeople: number
    fee: string
  }>(),
  {
    cover: '',
    address: '地点待定'
  }
)
</script>

<style scoped lang="scss">
.activity-card {
  overflow: hidden;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
}

.activity-card__cover {
  width: 100%;
  height: 260rpx;
  background: #dfe7dc;
}

.activity-card__cover--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dfe7dc 0%, #f2b84b 100%);
  color: #2f6f4e;
  font-size: 32rpx;
  font-weight: 800;
}

.activity-card__body {
  padding: 22rpx;
}

.activity-card__header,
.activity-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
}

.activity-card__title {
  flex: 1;
  font-size: 32rpx;
  font-weight: 700;
  color: #20251f;
}

.activity-card__meta,
.activity-card__footer {
  margin-top: 14rpx;
  font-size: 24rpx;
  color: #7b7b72;
}
</style>
