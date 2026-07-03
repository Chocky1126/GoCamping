<template>
  <view class="camp-card" @tap="$emit('select')">
    <image class="camp-card__cover" :src="coverSrc" mode="aspectFill" />

    <view class="camp-card__body">
      <view class="camp-card__header">
        <text class="camp-card__name">{{ name }}</text>
        <view class="camp-card__rating">
          <text class="camp-card__rating-star">★</text>
          <text>{{ score }}</text>
        </view>
      </view>

      <text class="camp-card__address">{{ address }}</text>

      <view v-if="features.length" class="camp-card__features">
        <text v-for="(feature, index) in features" :key="index" class="camp-card__feature">
          {{ feature }}
        </text>
      </view>

      <view class="camp-card__footer">
        <text class="camp-card__price">¥{{ price }} 起</text>
        <text class="camp-card__arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineEmits<{
  select: []
}>()

const props = withDefaults(
  defineProps<{
    name: string
    cover?: string | null
    address?: string
    score?: string
    price?: string | number
    features?: string[]
  }>(),
  {
    cover: '/static/images/camp-valley-pine.png',
    address: '地址待完善',
    score: '5.0',
    price: '80',
    features: () => []
  }
)

const coverSrc = computed(() => props.cover || '/static/images/camp-valley-pine.png')
</script>

<style scoped lang="scss">
.camp-card {
  display: flex;
  gap: 20rpx;
  padding: 20rpx;
  border: 1rpx solid var(--camp-border);
  border-radius: var(--camp-radius-lg);
  background: var(--camp-surface);
  box-shadow: var(--camp-shadow);
}

.camp-card__cover {
  flex: 0 0 206rpx;
  width: 206rpx;
  height: 172rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface-soft);
}

.camp-card__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.camp-card__header,
.camp-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14rpx;
}

.camp-card__name {
  min-width: 0;
  overflow: hidden;
  color: var(--camp-ink);
  font-size: 30rpx;
  font-weight: 900;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.camp-card__rating {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 4rpx;
  height: 34rpx;
  padding: 0 10rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-lime);
  color: var(--camp-ink);
  font-size: 22rpx;
  font-weight: 900;
}

.camp-card__rating-star {
  color: var(--camp-orange);
}

.camp-card__address {
  overflow: hidden;
  color: var(--camp-muted);
  font-size: 24rpx;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.camp-card__features {
  display: flex;
  flex-wrap: wrap;
  gap: 8rpx;
  min-height: 34rpx;
}

.camp-card__feature {
  max-width: 100%;
  padding: 7rpx 12rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface-soft);
  color: var(--camp-green-deep);
  font-size: 21rpx;
  font-weight: 700;
  line-height: 1;
}

.camp-card__footer {
  margin-top: auto;
}

.camp-card__price {
  color: var(--camp-orange);
  font-size: 28rpx;
  font-weight: 900;
}

.camp-card__arrow {
  flex-shrink: 0;
  color: var(--camp-green);
  font-size: 30rpx;
  font-weight: 900;
  line-height: 1;
}
</style>
