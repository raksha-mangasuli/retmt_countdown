// Pure date logic. No React, no browser APIs, so it can be unit tested.

export const DEFAULT_RETIREMENT_AGE = 60;
export const MIN_RETIREMENT_AGE = 50;
export const MAX_RETIREMENT_AGE = 70;

export type Summary = {
  retired: boolean;
  retirementDate: Date;
  days: number;
  weeks: number;
  weeksExtraDays: number;
  months: number;
  monthsExtraDays: number;
  mondays: number;
  weekends: number;
};

function utcDay(d: Date): number {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Whole calendar days from `from` to `to`. Safe across daylight saving changes. */
export function daysBetween(from: Date, to: Date): number {
  return Math.round((utcDay(to) - utcDay(from)) / 86_400_000);
}

/** Birthday on the retirement age. A 29 Feb birthday rolls to 1 March in non-leap years. */
export function retirementDate(birth: Date, age: number): Date {
  return new Date(birth.getFullYear() + age, birth.getMonth(), birth.getDate());
}

function addMonths(from: Date, months: number): Date {
  const first = new Date(from.getFullYear(), from.getMonth() + months, 1);
  const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return new Date(first.getFullYear(), first.getMonth(), Math.min(from.getDate(), lastDay));
}

/** Full calendar months from `from` to `to`, plus the days left over. */
export function monthsAndDays(from: Date, to: Date): { months: number; days: number } {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (addMonths(from, months) > to) months -= 1;
  const anchor = addMonths(from, months);
  return { months, days: daysBetween(anchor, to) };
}

/** How many times a weekday (0 = Sunday ... 6 = Saturday) falls from `from` up to, not including, `to`. */
export function countWeekday(from: Date, to: Date, weekday: number): number {
  const total = daysBetween(from, to);
  if (total <= 0) return 0;
  let count = 0;
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  for (let i = 0; i < total; i++) {
    if (d.getDay() === weekday) count++;
    d.setDate(d.getDate() + 1);
  }
  return count;
}

export function summarize(birth: Date, age: number, today: Date = new Date()): Summary {
  const target = retirementDate(birth, age);
  const days = daysBetween(today, target);
  if (days <= 0) {
    return {
      retired: true,
      retirementDate: target,
      days: 0,
      weeks: 0,
      weeksExtraDays: 0,
      months: 0,
      monthsExtraDays: 0,
      mondays: 0,
      weekends: 0,
    };
  }
  const md = monthsAndDays(today, target);
  return {
    retired: false,
    retirementDate: target,
    days,
    weeks: Math.floor(days / 7),
    weeksExtraDays: days % 7,
    months: md.months,
    monthsExtraDays: md.days,
    mondays: countWeekday(today, target, 1),
    weekends: countWeekday(today, target, 6),
  };
}

/** True only if y/m/d is a real calendar date (rejects 31 Feb). Month is 1 to 12. */
export function isRealDate(year: number, month: number, day: number): boolean {
  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
}
