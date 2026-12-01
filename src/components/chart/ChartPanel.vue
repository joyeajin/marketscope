<script setup lang="ts">
import { ref } from "vue";
import { storeToRefs } from "pinia";

import { useMarketStore } from "@/stores/marketStore";
import { useChartStore } from "@/stores/chartStore";
import { useLiveUpdate } from "@/composables/useLiveUpdate";

import ChartToolbar from "./ChartToolbar.vue";
import ChartSettingsPanel from "./ChartSettingsPanel.vue";
import MarketChart from "./MarketChart.vue";

const marketStore = useMarketStore();

const chartStore = useChartStore();

const { assets, candles, isLoading, error } = storeToRefs(marketStore);

const { interval, settings } = storeToRefs(chartStore);

const { isLive, toggle: toggleLive } = useLiveUpdate();

const showSettings = ref(false);

// 자산 목록 자체가 실패했으면 목록부터, 아니면 캔들만 다시 요청
const retry = () => {
  if (assets.value.length === 0) marketStore.fetchAssetList();
  else marketStore.fetchCandleList(interval.value);
};
</script>

<template>
  <div class="panel">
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
  </div>
</template>

<style scoped lang="scss">
.panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
