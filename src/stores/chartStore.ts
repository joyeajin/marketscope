import { defineStore } from "pinia";
import { ref, watch } from "vue";

import { CHART_INTERVALS, DEFAULT_CHART_SETTINGS } from "@/types/chart";
import { loadStorage, saveStorage } from "@/utils/storage";

import type { ChartInterval, ChartSettings } from "@/types/chart";

const STORAGE_KEY = "marketscope:chart";

interface StoredChart {
  interval?: ChartInterval;
  settings?: Partial<ChartSettings>;
}

export const useChartStore = defineStore("chart", () => {
  // ==========================================
  // 저장된 값 복원
  // ==========================================

  const stored = loadStorage<StoredChart>(STORAGE_KEY);

  // 저장된 기간이 현재 지원하는 값일 때만 사용
  const initialInterval: ChartInterval =
    stored?.interval && CHART_INTERVALS.includes(stored.interval)
      ? stored.interval
      : "1M";

  // 기본값 위에 덮어써서, 새로 추가된 설정 필드가 없어도 안전하게 동작
  const initialSettings: ChartSettings = {
    ...DEFAULT_CHART_SETTINGS,
    ...stored?.settings,
  };

  // ==========================================
  // State
  // ==========================================

  const interval = ref<ChartInterval>(initialInterval);

  const settings = ref<ChartSettings>(initialSettings);

  // ==========================================
  // 기간 변경
  // ==========================================

  const changeInterval = (value: ChartInterval) => {
    interval.value = value;
  };

  // ==========================================
  // 설정 변경 / 초기화
  // ==========================================

  const updateSettings = (patch: Partial<ChartSettings>) => {
    settings.value = { ...settings.value, ...patch };
  };

  const resetSettings = () => {
    settings.value = { ...DEFAULT_CHART_SETTINGS };
  };

  watch(
    [interval, settings],
    () => {
      saveStorage<StoredChart>(STORAGE_KEY, {
        interval: interval.value,
        settings: settings.value,
      });
    },
    { deep: true },
  );

  return {
    interval,

    settings,

    changeInterval,

    updateSettings,

    resetSettings,
  };
});
