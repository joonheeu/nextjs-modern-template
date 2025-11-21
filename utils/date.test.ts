import { describe, it, expect } from "vitest";
import { formatDate } from "@/utils/date";

describe("formatDate", () => {
  it("should format date in short format", () => {
    const date = new Date("2024-01-15");
    const formatted = formatDate(date, "short");
    expect(formatted).toContain("Jan");
    expect(formatted).toContain("15");
    expect(formatted).toContain("2024");
  });

  it("should format date in long format", () => {
    const date = new Date("2024-01-15");
    const formatted = formatDate(date, "long");
    expect(formatted).toContain("January");
  });

  it("should handle string dates", () => {
    const formatted = formatDate("2024-01-15", "short");
    expect(formatted).toContain("Jan");
  });
});
