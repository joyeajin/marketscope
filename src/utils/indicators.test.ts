import { describe, expect, it } from "vitest";
import { sma } from "./indicators";
import type { Candle } from "@/types/market";

const makeCandles = (closes: number[]): Candle[] =>
  closes.map((close, i) => ({
    time: 1000 + i * 60,
    open: close,
    high: close,
    low: close,
    close,
    volume: 100,
  }));

describe("sma", () => {
  it("기간 종가의 평균을 계산한다", () => {
    const result = sma(makeCandles([1, 2, 3, 4, 5]), 3);

    expect(result.map((p) => p.value)).toEqual([2, 3, 4]);
  });

  it("첫 값은 기간이 채워진 캔들의 시간에 찍힌다", () => {
    const candles = makeCandles([1, 2, 3, 4, 5]);

    expect(sma(candles, 3)[0].time).toBe(candles[2].time);
  });

  it("점의 개수는 캔들 수 - 기간 + 1이다", () => {
    expect(sma(makeCandles([1, 2, 3, 4, 5, 6]), 4)).toHaveLength(3);
  });

  it("데이터가 기간보다 적으면 빈 배열을 반환한다", () => {
    expect(sma(makeCandles([1, 2]), 5)).toEqual([]);
  });
});
