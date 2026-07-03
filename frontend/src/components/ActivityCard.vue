<template>
  <view class="activity-card" @tap="$emit('select')">
    <view class="activity-card__media">
      <image class="activity-card__cover" :src="coverSrc" mode="aspectFill" />
      <StatusTag class="activity-card__status" :label="statusLabel" tone="success" />
    </view>

    <view class="activity-card__body">
      <view class="activity-card__topline">
        <text class="activity-card__date">{{ dateRange }}</text>
        <text class="activity-card__price">¥{{ fee }}</text>
      </view>

      <text class="activity-card__title">{{ title }}</text>

      <view class="activity-card__meta">
        <text class="activity-card__address">{{ address }}</text>
        <text class="activity-card__capacity">{{ joinedPeople }}/{{ maxPeople }} 人</text>
      </view>

      <view v-if="tags.length" class="activity-card__tags">
        <text v-for="(tag, index) in tags" :key="index" class="activity-card__tag">{{ tag }}</text>
      </view>

      <view class="activity-card__leader">
        <text class="activity-card__leader-label">领队</text>
        <text class="activity-card__leader-name">{{ leaderName }}</text>
        <text class="activity-card__arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StatusTag from './StatusTag.vue'

defineEmits<{
  select: []
}>()

const props = withDefaults(
  defineProps<{
    title: string
    cover?: string | null
    statusLabel: string
    address?: string
    joinedPeople: number
    maxPeople: number
    fee: string | number
    dateRange?: string
    leaderName?: string
    tags?: string[]
  }>(),
  {
    cover: '/static/images/activity-forest-hike.png',
    address: '集合地见详情',
    dateRange: '周末出发',
    leaderName: '山野行者',
    tags: () => []
  }
)

const coverSrc = computed(() => props.cover || '/static/images/activity-forest-hike.png')
</script>

<style scoped lang="scss">
.activity-card {
  overflow: hidden;
  border: 1rpx solid var(--camp-border);
  border-radius: var(--camp-radius-lg);
  background: var(--camp-surface);
  box-shadow: var(--camp-shadow);
}

.activity-card__media {
  position: relative;
  width: 100%;
  height: 300rpx;
  background: var(--camp-surface-soft);
}

.activity-card__cover {
  display: block;
  width: 100%;
  height: 100%;
}

.activity-card__status {
  position: absolute;
  top: 20rpx;
  left: 20rpx;
}

.activity-card__body {
  padding: 24rpx;
}

.activity-card__topline,
.activity-card__meta,
.activity-card__leader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
}

.activity-card__date {
  min-width: 0;
  color: var(--camp-green-deep);
  font-size: 24rpx;
  font-weight: 800;
}

.activity-card__price {
  flex-shrink: 0;
  color: var(--camp-orange);
  font-size: 34rpx;
  font-weight: 900;
  line-height: 1;
}

.activity-card__title {
  display: block;
  margin-top: 14rpx;
  color: var(--camp-ink);
  font-size: 34rpx;
  font-weight: 900;
  line-height: 1.35;
}

.activity-card__meta {
  margin-top: 14rpx;
  color: var(--camp-muted);
  font-size: 24rpx;
}

.activity-card__address {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.activity-card__capacity {
  flex-shrink: 0;
  color: var(--camp-green);
  font-weight: 800;
}

.activity-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  margin-top: 18rpx;
}

.activity-card__tag {
  max-width: 100%;
  padding: 8rpx 14rpx;
  border-radius: var(--camp-radius);
  background: var(--camp-surface-soft);
  color: var(--camp-green-deep);
  font-size: 22rpx;
  font-weight: 700;
  line-height: 1;
}

.activity-card__leader {
  margin-top: 20rpx;
  padding-top: 18rpx;
  border-top: 1rpx solid var(--camp-border);
}

.activity-card__leader-label {
  flex-shrink: 0;
  color: var(--camp-muted);
  font-size: 22rpx;
}

.activity-card__leader-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--camp-text);
  font-size: 24rpx;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.activity-card__arrow {
  flex-shrink: 0;
  color: var(--camp-green);
  font-size: 32rpx;
  font-weight: 900;
  line-height: 1;
}
</style>
