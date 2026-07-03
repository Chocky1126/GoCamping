<template>
  <view class="status-tag" :class="toneClass">
    <view class="status-tag__marker" />
    <text>{{ label }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
}>()

const toneClass = computed(() => `status-tag--${props.tone ?? 'neutral'}`)
</script>

<style scoped lang="scss">
.status-tag {
  --status-tag-bg: var(--camp-surface-soft);
  --status-tag-color: var(--camp-muted);
  --status-tag-marker: var(--camp-border);

  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  height: 42rpx;
  padding: 0 18rpx;
  border: 2rpx solid transparent;
  border-radius: var(--camp-radius);
  box-sizing: border-box;
  background: var(--status-tag-bg);
  color: var(--status-tag-color);
  font-size: 22rpx;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.status-tag__marker {
  width: 10rpx;
  height: 10rpx;
  border-radius: 50%;
  background: var(--status-tag-marker);
}

.status-tag--neutral {
  --status-tag-bg: var(--camp-surface-soft);
  --status-tag-color: var(--camp-muted);
  --status-tag-marker: var(--camp-border);
}

.status-tag--success {
  --status-tag-bg: var(--camp-green);
  --status-tag-color: #fff;
  --status-tag-marker: var(--camp-lime);

  border-color: var(--camp-lime);
}

.status-tag--warning {
  --status-tag-bg: var(--camp-lime);
  --status-tag-color: var(--camp-ink);
  --status-tag-marker: var(--camp-orange);
}

.status-tag--danger {
  --status-tag-bg: var(--camp-danger);
  --status-tag-color: #fff;
  --status-tag-marker: var(--camp-orange);
}
</style>
