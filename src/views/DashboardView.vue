<script setup lang="ts">
import { storeToRefs } from "pinia";
import { ref } from "vue";
import { useMarketData } from "@/composables/useMarketData";
import AssetList from "@/components/market/AssetList.vue";
import AssetSummary from "@/components/market/AssetSummary.vue";
import ChartToolbar from "@/components/chart/ChartToolbar.vue";
import MarketChart from "@/components/chart/MarketChart.vue";
import ChartSettingsPanel from "@/components/chart/ChartSettingsPanel.vue";
import { useLiveUpdate } from "@/composables/useLiveUpdate";

const { isLive, toggle: toggleLive } = useLiveUpdate();

const { marketStore, chartStore } = useMarketData();

const { assets, selectedId, selectedAsset, candles, isLoading, error } =
  storeToRefs(marketStore);

const { interval, settings } = storeToRefs(chartStore);

const showSettings = ref(false);

// 자산 목록 자체가 실패했으면 목록부터 요청. 아니면 캔들만 다시 요청
const retry = () => {
  if (assets.value.length === 0) marketStore.fetchAssetList();
  else marketStore.fetchCandleList(interval.value);
};
</script>

<template>
  <div class="dashboard">
    <AssetList
      :assets="assets"
      :selected-id="selectedId"
      @select="marketStore.selectAsset"
    />

    <section class="card main">
      <AssetSummary :asset="selectedAsset" />
      <ChartToolbar
        :interval="interval"
        :is-live="isLive"
        @update:interval="chartStore.changeInterval"
        @toggle-settings="showSettings = !showSettings"
        @toggle-live="toggleLive"
      />
      <ChartSettingsPanel
        v-if="showSettings"
        :settings="settings"
        @update="chartStore.updateSettings"
        @reset="chartStore.resetSettings"
      />
      <MarketChart
        :candles="candles"
        :settings="settings"
        :loading="isLoading"
        :error="error"
        @retry="retry"
      />
    </section>
  </div>
</template>

<style scoped lang="scss">
.dashboard {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
  align-items: start;
}

.main {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  padding: 20px;
}

@media (max-width: 1024px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}
</style>
