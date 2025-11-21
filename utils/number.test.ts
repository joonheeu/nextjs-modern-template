import { describe, it, expect } from "vitest";
import { formatNumber } from "@/utils/number";

describe("formatNumber", () => {
  it("should format numbers with thousand separators", () => {
    expect(formatNumber(1000)).toBe("1,000");
    expect(formatNumber(1234567)).toBe("1,234,567");
  });

  it("should handle small numbers", () => {
    expect(formatNumber(42)).toBe("42");
  });
});

