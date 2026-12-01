<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useMarketData } from "@/composables/useMarketData";
import AssetList from "@/components/market/AssetList.vue";
import AssetSummary from "@/components/market/AssetSummary.vue";
import ChartPanel from "@/components/chart/ChartPanel.vue";

const { marketStore } = useMarketData();

const { assets, selectedId, selectedAsset } = storeToRefs(marketStore);
</script>

<template>
  <div class="dashboard">
    <AssetList
      :assets="assets"
      :selected-id="selectedId"
      @select="marketStore.selectAsset"
    />

    <section class="card main">
      <AssetSummary :asset="selectedAsset" with-link />
      <ChartPanel />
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
