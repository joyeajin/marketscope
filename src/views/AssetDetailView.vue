<script setup lang="ts">
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";

import { useMarketData } from "@/composables/useMarketData";
import AssetSummary from "@/components/market/AssetSummary.vue";
import AssetStats from "@/components/market/AssetStats.vue";
import ChartPanel from "@/components/chart/ChartPanel.vue";

import type { AssetId } from "@/types/market";

const route = useRoute();

const { marketStore } = useMarketData();

const { assets, selectedAsset, candles, isLoading } = storeToRefs(marketStore);

const routeId = computed(() => route.params.id as AssetId);

const exists = computed(() =>
  assets.value.some((asset) => asset.id === routeId.value),
);

// 주소의 id가 바뀌거나 자산 목록이 로드되면 선택 자산을 맞춘다
watch(
  [routeId, () => assets.value.length],
  () => {
    if (exists.value) marketStore.selectAsset(routeId.value);
  },
  { immediate: true },
);
</script>

<template>
  <div class="detail">
    <RouterLink to="/" class="back">← 대시보드</RouterLink>

    <p v-if="assets.length > 0 && !exists" class="empty">
      존재하지 않는 자산입니다.
    </p>

    <template v-else>
      <section class="card box">
        <AssetSummary :asset="selectedAsset" />
        <ChartPanel />
      </section>

      <AssetStats v-if="!isLoading" :candles="candles" />
    </template>
  </div>
</template>

<style scoped lang="scss">
.detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.back {
  font-size: 14px;
  color: var(--sub);
  text-decoration: none;
}

.box {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
}

.empty {
  padding: 40px 0;
  text-align: center;
  color: var(--sub);
}
</style>
