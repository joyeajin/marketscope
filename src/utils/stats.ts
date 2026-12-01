import type { Candle } from "@/types/market";

export interface CandleStats {
  high: number;
  low: number;
  avgVolume: number;
  changePercent: number;
}

// 현재 불러온 기간 기준의 요약 통계
export const getCandleStats = (candles: Candle[]): CandleStats | null => {
  if (candles.length === 0) return null;

  const first = candles[0];

  const last = candles[candles.length - 1];

  return {
    high: Math.max(...candles.map((c) => c.high)),
    low: Math.min(...candles.map((c) => c.low)),
    avgVolume: candles.reduce((sum, c) => sum + c.volume, 0) / candles.length,
    changePercent: (last.close / first.open - 1) * 100,
  };
};
