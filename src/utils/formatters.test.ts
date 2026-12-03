import { describe, expect, it } from "vitest";
import { formatPercent, formatPrice, formatVolume } from "./formatters";

describe("formatPrice", () => {
  it("천 단위 구분과 소수 둘째 자리까지 표시한다", () => {
    expect(formatPrice(1234.5)).toBe("1,234.50");
  });
});

describe("formatVolume", () => {
  it("백만 이상은 M 단위로 표시한다", () => {
    expect(formatVolume(1_250_000)).toBe("1.25M");
  });

  it("천 이상은 K 단위로 표시한다", () => {
    expect(formatVolume(35_400)).toBe("35.4K");
  });

  it("천 미만은 그대로 표시한다", () => {
    expect(formatVolume(999)).toBe("999");
  });
});

describe("formatPercent", () => {
  it("양수에는 + 부호를 붙인다", () => {
    expect(formatPercent(1.26)).toBe("+1.26%");
  });

  it("음수는 - 부호를 유지한다", () => {
    expect(formatPercent(-0.5)).toBe("-0.50%");
  });

  it("0에는 부호를 붙이지 않는다", () => {
    expect(formatPercent(0)).toBe("0.00%");
  });
});
