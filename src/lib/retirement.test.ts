import { describe, expect, it } from "vitest";
import {
  countWeekday,
  daysBetween,
  isRealDate,
  monthsAndDays,
  retirementDate,
  summarize,
} from "./retirement";

describe("daysBetween", () => {
  it("counts whole days", () => {
    expect(daysBetween(new Date(2026, 11, 12), new Date(2026, 11, 13))).toBe(1);
    expect(daysBetween(new Date(2026, 0, 1), new Date(2027, 0, 1))).toBe(365);
  });
  it("is not thrown off by daylight saving changes", () => {
    expect(daysBetween(new Date(2026, 2, 28), new Date(2026, 2, 30))).toBe(2);
    expect(daysBetween(new Date(2026, 9, 24), new Date(2026, 9, 26))).toBe(2);
  });
});

describe("retirementDate", () => {
  it("adds the retirement age to the birth year", () => {
    expect(retirementDate(new Date(1971, 4, 14), 60)).toEqual(new Date(2031, 4, 14));
  });
  it("moves a 29 Feb birthday to 1 March in a non-leap year", () => {
    expect(retirementDate(new Date(1972, 1, 29), 61)).toEqual(new Date(2033, 2, 1));
  });
});

describe("monthsAndDays", () => {
  it("returns whole months and leftover days", () => {
    expect(monthsAndDays(new Date(2026, 0, 15), new Date(2026, 3, 20))).toEqual({ months: 3, days: 5 });
  });
  it("handles month ends", () => {
    expect(monthsAndDays(new Date(2026, 0, 31), new Date(2026, 2, 1))).toEqual({ months: 1, days: 1 });
  });
  it("returns zero months when under a month", () => {
    expect(monthsAndDays(new Date(2026, 5, 10), new Date(2026, 5, 25))).toEqual({ months: 0, days: 15 });
  });
});

describe("countWeekday", () => {
  it("counts Mondays in a two week span", () => {
    // 1 Dec 2026 is a Tuesday. 1 to 15 Dec has Mondays on the 7th and 14th.
    expect(countWeekday(new Date(2026, 11, 1), new Date(2026, 11, 15), 1)).toBe(2);
  });
  it("is zero for an empty span", () => {
    expect(countWeekday(new Date(2026, 11, 1), new Date(2026, 11, 1), 1)).toBe(0);
  });
});

describe("summarize", () => {
  const today = new Date(2026, 11, 12);
  it("gives matching days, weeks and months for a person about 4 years out", () => {
    const s = summarize(new Date(1971, 11, 12), 60, today);
    expect(s.retired).toBe(false);
    expect(s.days).toBe(daysBetween(today, new Date(2031, 11, 12)));
    expect(s.weeks * 7 + s.weeksExtraDays).toBe(s.days);
    expect(s.months).toBe(60);
    expect(s.monthsExtraDays).toBe(0);
  });
  it("is retired on and after the retirement date", () => {
    expect(summarize(new Date(1966, 11, 12), 60, today).retired).toBe(true);
    expect(summarize(new Date(1960, 0, 1), 60, today).retired).toBe(true);
  });
  it("counts the last day as 1 day left", () => {
    expect(summarize(new Date(1966, 11, 13), 60, today).days).toBe(1);
  });
});

describe("isRealDate", () => {
  it("accepts real dates and leap days", () => {
    expect(isRealDate(1971, 5, 14)).toBe(true);
    expect(isRealDate(1972, 2, 29)).toBe(true);
  });
  it("rejects impossible dates", () => {
    expect(isRealDate(1971, 2, 29)).toBe(false);
    expect(isRealDate(1971, 4, 31)).toBe(false);
  });
});
