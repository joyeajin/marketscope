import { onBeforeUnmount, ref } from "vue";

import { useMarketStore } from "@/stores/marketStore";
import { useChartStore } from "@/stores/chartStore";

const TICK_MS = 1000;

export function useLiveUpdate() {
  const marketStore = useMarketStore();

  const chartStore = useChartStore();

  const isLive = ref(false);

  let timer: number | null = null;

  const start = () => {
    if (timer !== null) return;

    isLive.value = true;

    timer = window.setInterval(() => {
      marketStore.applyTick(chartStore.interval);
    }, TICK_MS);
  };

  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }

    isLive.value = false;
  };

  const toggle = () => (isLive.value ? stop() : start());

  // 화면을 떠날 때 타이머가 남지 않게 정리
  onBeforeUnmount(stop);

  return { isLive, toggle };
}
