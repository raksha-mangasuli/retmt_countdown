import { DEFAULT_RETIREMENT_AGE, MAX_RETIREMENT_AGE, MIN_RETIREMENT_AGE, isRealDate } from "./retirement";

export type Profile = { year: number; month: number; day: number; retireAge: number };

const KEY = "retire-countdown:profile";

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<Profile>;
    const age = Number(p.retireAge ?? DEFAULT_RETIREMENT_AGE);
    if (
      typeof p.year === "number" &&
      typeof p.month === "number" &&
      typeof p.day === "number" &&
      isRealDate(p.year, p.month, p.day) &&
      age >= MIN_RETIREMENT_AGE &&
      age <= MAX_RETIREMENT_AGE
    ) {
      return { year: p.year, month: p.month, day: p.day, retireAge: age };
    }
  } catch {
    // Storage blocked or corrupted: start fresh.
  }
  return null;
}

export function saveProfile(p: Profile): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // If storage is blocked the app still works for this visit.
  }
}

export function clearProfile(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing to do.
  }
}
