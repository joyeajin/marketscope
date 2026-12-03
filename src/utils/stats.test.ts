import { describe, expect, it } from "vitest";
import { getCandleStats } from "./stats";
import type { Candle } from "@/types/market";

const candles: Candle[] = [
  { time: 1, open: 100, high: 110, low: 95, close: 105, volume: 1000 },
  { time: 2, open: 105, high: 120, low: 100, close: 110, volume: 3000 },
];

describe("getCandleStats", () => {
  it("빈 배열이면 null을 반환한다", () => {
    expect(getCandleStats([])).toBeNull();
  });

  it("최고가, 최저가, 평균 거래량을 계산한다", () => {
    const stats = getCandleStats(candles);

    expect(stats?.high).toBe(120);
    expect(stats?.low).toBe(95);
    expect(stats?.avgVolume).toBe(2000);
  });

  it("등락률은 첫 시가 대비 마지막 종가로 계산한다", () => {
    expect(getCandleStats(candles)?.changePercent).toBeCloseTo(10);
  });
});
