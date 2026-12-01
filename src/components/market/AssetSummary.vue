<script setup lang="ts">
import type { Asset } from "@/types/market";
import { formatPercent, formatPrice } from "@/utils/formatters";

defineProps<{
  asset: Asset | null;
  withLink?: boolean;
}>();
</script>

<template>
  <div v-if="asset" class="summary">
    <h2>
      {{ asset.name }}
      <small>{{ asset.symbol }}</small>
    </h2>

    <div class="price">
      <strong>{{ formatPrice(asset.price) }}</strong>
      <span :class="asset.changePercent >= 0 ? 'up' : 'down'">
        {{ formatPercent(asset.changePercent) }}
      </span>
    </div>

    <RouterLink
      v-if="withLink"
      class="detail"
      :to="{ name: 'asset-detail', params: { id: asset.id } }"
    >
      상세 보기 →
    </RouterLink>
  </div>
</template>

<style scoped lang="scss">
.summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

h2 small {
  margin-left: 8px;
  font-size: 14px;
  font-weight: 400;
  color: var(--sub);
}

.price {
  display: flex;
  align-items: baseline;
  gap: 10px;

  strong {
    font-size: 28px;
  }
}

.up {
  color: var(--up);
}

.down {
  color: var(--down);
}

.detail {
  margin-left: auto;
  font-size: 14px;
  color: var(--sub);
  text-decoration: none;

  &:hover {
    color: var(--text);
  }
}
</style>
