<script setup lang="ts">
import { computed } from "vue";
import type { Candle } from "@/types/market";
import { getCandleStats } from "@/utils/stats";
import { formatPercent, formatPrice, formatVolume } from "@/utils/formatters";

const props = defineProps<{
  candles: Candle[];
}>();

const stats = computed(() => getCandleStats(props.candles));
</script>

<template>
  <dl v-if="stats" class="stats">
    <div>
      <dt>기간 최고가</dt>
      <dd>{{ formatPrice(stats.high) }}</dd>
    </div>
    <div>
      <dt>기간 최저가</dt>
      <dd>{{ formatPrice(stats.low) }}</dd>
    </div>
    <div>
      <dt>평균 거래량</dt>
      <dd>{{ formatVolume(Math.round(stats.avgVolume)) }}</dd>
    </div>
    <div>
      <dt>기간 등락률</dt>
      <dd :class="stats.changePercent >= 0 ? 'up' : 'down'">
        {{ formatPercent(stats.changePercent) }}
      </dd>
    </div>
  </dl>
</template>

<style scoped lang="scss">
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;

  div {
    padding: 14px;
    border: 1px solid var(--line);
    border-radius: 12px;
  }

  dt {
    font-size: 12px;
    color: var(--sub);
  }

  dd {
    margin-top: 6px;
    font-size: 18px;
    font-weight: 600;
  }
}

.up {
  color: var(--up);
}

.down {
  color: var(--down);
}

@media (max-width: 768px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
