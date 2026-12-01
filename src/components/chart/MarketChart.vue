<script setup lang="ts">
import { ref, toRef } from "vue";
import type { Candle } from "@/types/market";
import type { ChartSettings } from "@/types/chart";
import { useMarketChart } from "@/composables/useMarketChart";
import ChartLegend from "./ChartLegend.vue";

const props = defineProps<{
  candles: Candle[];
  settings: ChartSettings;
  loading?: boolean;
  error?: string | null;
}>();

defineEmits<{
  (e: "retry"): void;
}>();

const chartContainer = ref<HTMLElement | null>(null);

const { hovered } = useMarketChart(
  chartContainer,
  toRef(props, "candles"),
  toRef(props, "settings"),
);
</script>

<template>
  <div class="wrap">
    <ChartLegend :candle="hovered" />

    <div class="box">
      <div ref="chartContainer" class="chart" />

      <div v-if="loading" class="overlay">
        <span class="spinner" />
        불러오는 중...
      </div>

      <div v-else-if="error" class="overlay">
        <p>{{ error }}</p>
        <button @click="$emit('retry')">다시 시도</button>
      </div>

      <div v-else-if="candles.length === 0" class="overlay">
        표시할 데이터가 없습니다.
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.box {
  position: relative;
}

.chart {
  width: 100%;
  height: 460px;
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: rgba(0, 0, 0, 0.35);
  color: var(--sub);
  font-size: 14px;

  button {
    padding: 8px 16px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: transparent;
    color: var(--text);
    cursor: pointer;
  }
}

.spinner {
  width: 22px;
  height: 22px;
  border: 3px solid var(--line);
  border-top-color: var(--text);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .chart {
    height: 340px;
  }
}
</style>
