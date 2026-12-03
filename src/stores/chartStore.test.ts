import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { nextTick } from "vue";

import { useChartStore } from "./chartStore";
import { DEFAULT_CHART_SETTINGS } from "@/types/chart";

const KEY = "marketscope:chart";

beforeEach(() => {
  localStorage.clear();
  setActivePinia(createPinia());
});

describe("chartStore 복원", () => {
  it("저장된 값이 없으면 기본값으로 시작한다", () => {
    const store = useChartStore();

    expect(store.interval).toBe("1M");
    expect(store.settings).toEqual(DEFAULT_CHART_SETTINGS);
  });

  it("JSON이 깨져 있어도 기본값으로 시작한다", () => {
    localStorage.setItem(KEY, "{broken");

    const store = useChartStore();

    expect(store.interval).toBe("1M");
    expect(store.settings).toEqual(DEFAULT_CHART_SETTINGS);
  });

  it("지원하지 않는 기간은 1M으로 되돌린다", () => {
    localStorage.setItem(KEY, JSON.stringify({ interval: "9Y" }));

    expect(useChartStore().interval).toBe("1M");
  });

  it("일부 필드만 저장되어 있으면 나머지는 기본값으로 채운다", () => {
    localStorage.setItem(KEY, JSON.stringify({ settings: { maPeriod: 10 } }));

    const store = useChartStore();

    expect(store.settings.maPeriod).toBe(10);
    expect(store.settings.candleUpColor).toBe(
      DEFAULT_CHART_SETTINGS.candleUpColor,
    );
  });
});

describe("chartStore 저장", () => {
  it("설정을 바꾸면 localStorage에 저장된다", async () => {
    const store = useChartStore();

    store.updateSettings({ maPeriod: 60 });
    await nextTick();

    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");

    expect(saved.settings.maPeriod).toBe(60);
  });

  it("초기화하면 기본값으로 돌아간다", () => {
    const store = useChartStore();

    store.updateSettings({ maPeriod: 60 });
    store.resetSettings();

    expect(store.settings).toEqual(DEFAULT_CHART_SETTINGS);
  });
});
