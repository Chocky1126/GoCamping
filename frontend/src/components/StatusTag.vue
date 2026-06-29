<template>
  <view class="status-tag" :class="toneClass">{{ label }}</view>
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
  display: inline-flex;
  align-items: center;
  height: 40rpx;
  padding: 0 16rpx;
  border-radius: 6rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.status-tag--neutral {
  background: #eeeeea;
  color: #66665e;
}

.status-tag--success {
  background: #e4f1e9;
  color: #2f6f4e;
}

.status-tag--warning {
  background: #fff4d9;
  color: #96630e;
}

.status-tag--danger {
  background: #f8e2dd;
  color: #c4513f;
}
</style>
