export type ChartInterval = "1D" | "1W" | "1M" | "3M";

export const CHART_INTERVALS: ChartInterval[] = ["1D", "1W", "1M", "3M"];

export interface ChartSettings {
  showVolume: boolean;
  showMovingAverage: boolean;
  maPeriod: number;
  showGrid: boolean;
  candleUpColor: string;
  candleDownColor: string;
  showMa: boolean;
}

export const DEFAULT_CHART_SETTINGS: ChartSettings = {
  showVolume: true,
  showMovingAverage: true,
  maPeriod: 20,
  showGrid: true,
  candleUpColor: "#26a69a",
  candleDownColor: "#ef5350",
  showMa: true,
};

export const MA_PERIODS = [5, 10, 20, 60] as const;

// 기간별 캔들 한 개의 길이(초)
export const INTERVAL_STEP_SECONDS: Record<ChartInterval, number> = {
  "1D": 15 * 60,
  "1W": 60 * 60,
  "1M": 24 * 60 * 60,
  "3M": 24 * 60 * 60,
};
