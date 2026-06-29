<template>
  <view class="page camp-detail-page">
    <view v-if="loading" class="detail-state">
      <text>加载中...</text>
    </view>

    <view v-else-if="errorText" class="detail-state">
      <text>{{ errorText }}</text>
      <wd-button type="success" size="small" @click="reload">重试</wd-button>
    </view>

    <view v-else-if="camp" class="camp-detail">
      <image v-if="camp.cover_image" class="camp-detail__cover" :src="camp.cover_image" mode="aspectFill" />
      <view v-else class="camp-detail__cover camp-detail__cover--fallback">
        <text>Camp</text>
      </view>

      <view class="camp-detail__header">
        <view>
          <text class="camp-detail__name">{{ camp.name }}</text>
          <text class="camp-detail__address">{{ camp.address || '地址待完善' }}</text>
        </view>
        <view class="camp-detail__score">
          <text>{{ camp.score || '5.0' }}</text>
          <text>推荐</text>
        </view>
      </view>

      <view class="camp-detail__chips">
        <text class="camp-detail__chip">{{ camp.camp_type || '综合营地' }}</text>
        <text class="camp-detail__chip">{{ camp.open_time || '开放时间待定' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">配套设施</text>
        <text class="detail-copy">{{ camp.facilities || '营地设施待补充' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">停车信息</text>
        <text class="detail-copy">{{ camp.parking_info || '停车信息待补充' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">收费说明</text>
        <text class="detail-copy">{{ camp.price_desc || '收费说明待补充' }}</text>
      </view>

      <view class="detail-section">
        <text class="detail-section__title">联系方式</text>
        <text class="detail-line">开放：{{ camp.open_time || '待定' }}</text>
        <text class="detail-line">电话：{{ camp.phone || '待补充' }}</text>
      </view>

      <view class="camp-detail__footer">
        <wd-button block type="success" @click="goMap">地图导航</wd-button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getCampDetail, type CampDetail } from '@/api/camp'

const camp = ref<CampDetail | null>(null)
const campId = ref(0)
const loading = ref(false)
const errorText = ref('')

async function loadDetail(id: number) {
  if (!id) {
    errorText.value = '营地不存在'
    return
  }

  loading.value = true
  errorText.value = ''

  try {
    camp.value = await getCampDetail(id)
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '营地加载失败'
  } finally {
    loading.value = false
  }
}

function reload() {
  void loadDetail(campId.value)
}

function goMap() {
  if (!camp.value?.latitude || !camp.value?.longitude) {
    uni.showToast({ title: '营地坐标待补充', icon: 'none' })
    return
  }

  uni.openLocation({
    latitude: Number(camp.value.latitude),
    longitude: Number(camp.value.longitude),
    name: camp.value.name,
    address: camp.value.address || ''
  })
}

onLoad((query) => {
  const id = Number(query?.id || 0)
  campId.value = id
  void loadDetail(id)
})
</script>

<style scoped lang="scss">
.camp-detail-page {
  padding-bottom: 128rpx;
}

.detail-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;
  padding: 96rpx 24rpx;
  color: #7b7b72;
  font-size: 28rpx;
}

.camp-detail__cover {
  width: 100%;
  height: 360rpx;
  border-radius: 8rpx;
  background: #dfe7dc;
}

.camp-detail__cover--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dfe7dc 0%, #e4f1e9 100%);
  color: #2f6f4e;
  font-size: 38rpx;
  font-weight: 800;
}

.camp-detail__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 22rpx;
  margin: 28rpx 0 20rpx;
}

.camp-detail__name,
.camp-detail__address {
  display: block;
}

.camp-detail__name {
  color: #20251f;
  font-size: 42rpx;
  font-weight: 800;
  line-height: 1.35;
}

.camp-detail__address {
  margin-top: 12rpx;
  color: #62635a;
  font-size: 26rpx;
  line-height: 1.5;
}

.camp-detail__score {
  flex: 0 0 120rpx;
  padding: 16rpx 10rpx;
  border-radius: 8rpx;
  background: #e4f1e9;
  color: #2f6f4e;
  text-align: center;
}

.camp-detail__score text {
  display: block;
  font-size: 22rpx;
  font-weight: 700;
}

.camp-detail__score text:first-child {
  font-size: 32rpx;
  font-weight: 800;
}

.camp-detail__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-bottom: 26rpx;
}

.camp-detail__chip {
  padding: 10rpx 18rpx;
  border-radius: 8rpx;
  background: #ffffff;
  border: 1rpx solid #e4e0d4;
  color: #57584f;
  font-size: 24rpx;
}

.detail-section {
  padding: 26rpx 0;
  border-top: 1rpx solid #e4e0d4;
}

.detail-section__title {
  display: block;
  margin-bottom: 14rpx;
  color: #20251f;
  font-size: 30rpx;
  font-weight: 800;
}

.detail-line,
.detail-copy {
  display: block;
  color: #57584f;
  font-size: 26rpx;
  line-height: 1.65;
}

.camp-detail__footer {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 18rpx 24rpx calc(18rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #e4e0d4;
  background: #f7f4ed;
}
</style>
