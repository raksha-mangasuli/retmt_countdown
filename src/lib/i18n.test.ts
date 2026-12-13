import { describe, expect, it } from "vitest";
import { formatLong, monthName } from "./i18n";

describe("i18n date text", () => {
  it("formats the long date in English", () => {
    expect(formatLong("en", new Date(2031, 4, 14))).toBe("Wednesday, 14 May 2031");
  });
  it("gives month names in English", () => {
    expect(monthName("en", 5)).toBe("May");
  });
  it("gives Kannada text with Western digits", () => {
    const text = formatLong("kn", new Date(2031, 4, 14));
    expect(text).toContain("14");
    expect(text).toContain("2031");
    expect(text).toMatch(/[ಀ-೿]/);
  });
});
