import type { ReactNode } from "react";

export type Lang = "en" | "kn";

const LANG_KEY = "retire-countdown:lang";

export function loadLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === "en" || v === "kn") return v;
  } catch {
    // Storage blocked: use English.
  }
  return "en";
}

export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Nothing to do.
  }
}

// "-u-nu-latn" keeps Western digits in Kannada, like the approved mockup.
const LOCALE: Record<Lang, string> = { en: "en-GB", kn: "kn-IN-u-nu-latn" };

export function monthName(lang: Lang, month: number): string {
  return new Date(2024, month - 1, 1).toLocaleDateString(LOCALE[lang], { month: "long" });
}

/** "Wednesday, 14 May 2031" (and the Kannada equivalent). */
export function formatLong(lang: Lang, d: Date): string {
  const weekday = d.toLocaleDateString(LOCALE[lang], { weekday: "long" });
  const month = d.toLocaleDateString(LOCALE[lang], { month: "long" });
  return `${weekday}, ${d.getDate()} ${month} ${d.getFullYear()}`;
}

export function formatNumber(lang: Lang, n: number): string {
  return n.toLocaleString(LOCALE[lang]);
}

const strong = (n: string) => <strong>{n}</strong>;

type Strings = {
  switchLabel: string;
  birth: {
    eyebrow: string;
    title: string;
    day: string;
    month: string;
    year: string;
    pick: string;
    retireAge: string;
    less: string;
    more: string;
    submit: string;
    privacy: string;
    errPick: string;
    errDate: string;
    back: string;
  };
  count: {
    eyebrow: string;
    daysAria: (n: string) => string;
    weeks: (n: number) => string;
    months: (n: number) => string;
    andDays: (n: number) => string;
    dotsNote: (extra: number) => string;
    stamp: string;
    mondaysLine: (mondays: string, weekends: string) => ReactNode;
    closer: string;
    change: string;
    retiredTitle: string;
    retiredBody: string;
    retiredDate: (date: string) => string;
  };
};

const en: Strings = {
  switchLabel: "Language",
  birth: {
    eyebrow: "Your birthday",
    title: "When were you born?",
    day: "Day",
    month: "Month",
    year: "Year",
    pick: "Pick",
    retireAge: "Retirement age",
    less: "One year less",
    more: "One year more",
    submit: "Show my countdown",
    privacy: "Your date stays on this device only.",
    errPick: "Please choose the day, month and year.",
    errDate: "That date does not exist. Please check the day and month.",
    back: "Go back",
  },
  count: {
    eyebrow: "Days to go",
    daysAria: (n) => `${n} days to go`,
    weeks: (n) => (n === 1 ? "week" : "weeks"),
    months: (n) => (n === 1 ? "month" : "months"),
    andDays: (n) => `and ${n} ${n === 1 ? "day" : "days"}`,
    dotsNote: (extra) =>
      extra > 0
        ? `Each dot is one week. The half dot is the last ${extra} ${extra === 1 ? "day" : "days"}.`
        : "Each dot is one week.",
    stamp: "Retirement day",
    mondaysLine: (m, w) => (
      <>
        Only {strong(m)} Mondays and {strong(w)} weekends to go.
      </>
    ),
    closer: "One day closer.",
    change: "Change my details",
    retiredTitle: "Congratulations!",
    retiredBody: "You have reached retirement. Enjoy every day.",
    retiredDate: (date) => `Your retirement day was ${date}.`,
  },
};

// Kannada has no singular and plural forms for these words, so the lines stay simple.
// These translations are a first draft and should be proofread by a Kannada speaker.
const kn: Strings = {
  switchLabel: "ಭಾಷೆ",
  birth: {
    eyebrow: "ಜನ್ಮ ದಿನಾಂಕ",
    title: "ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕ ಯಾವುದು?",
    day: "ದಿನ",
    month: "ತಿಂಗಳು",
    year: "ವರ್ಷ",
    pick: "ಆಯ್ಕೆಮಾಡಿ",
    retireAge: "ನಿವೃತ್ತಿ ವಯಸ್ಸು",
    less: "ಒಂದು ವರ್ಷ ಕಡಿಮೆ",
    more: "ಒಂದು ವರ್ಷ ಹೆಚ್ಚು",
    submit: "ಉಳಿದ ದಿನಗಳನ್ನು ತೋರಿಸಿ",
    privacy: "ನಿಮ್ಮ ದಿನಾಂಕ ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ.",
    errPick: "ದಯವಿಟ್ಟು ದಿನ, ತಿಂಗಳು ಮತ್ತು ವರ್ಷವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errDate: "ಆ ದಿನಾಂಕ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ. ದಯವಿಟ್ಟು ದಿನ ಮತ್ತು ತಿಂಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    back: "ಹಿಂದೆ ಹೋಗಿ",
  },
  count: {
    eyebrow: "ಉಳಿದ ದಿನಗಳು",
    daysAria: (n) => `${n} ದಿನಗಳು ಉಳಿದಿವೆ`,
    weeks: () => "ವಾರ",
    months: () => "ತಿಂಗಳು",
    andDays: (n) => `ಮತ್ತು ${n} ದಿನ`,
    dotsNote: (extra) =>
      extra > 0
        ? `ಪ್ರತಿ ಚುಕ್ಕೆ ಒಂದು ವಾರ. ಅರ್ಧ ಚುಕ್ಕೆ ಕೊನೆಯ ${extra} ದಿನ.`
        : "ಪ್ರತಿ ಚುಕ್ಕೆ ಒಂದು ವಾರ.",
    stamp: "ನಿವೃತ್ತಿ ದಿನ",
    mondaysLine: (m, w) => (
      <>
        ಇನ್ನು ಕೇವಲ {strong(m)} ಸೋಮವಾರ ಮತ್ತು {strong(w)} ವಾರಾಂತ್ಯಗಳು ಬಾಕಿ.
      </>
    ),
    closer: "ಒಂದು ದಿನ ಹತ್ತಿರ.",
    change: "ನನ್ನ ವಿವರ ಬದಲಿಸಿ",
    retiredTitle: "ಅಭಿನಂದನೆಗಳು!",
    retiredBody: "ನೀವು ನಿವೃತ್ತಿಯನ್ನು ತಲುಪಿದ್ದೀರಿ. ಪ್ರತಿ ದಿನವನ್ನು ಆನಂದಿಸಿ.",
    retiredDate: (date) => `ನಿಮ್ಮ ನಿವೃತ್ತಿ ದಿನ ${date} ಆಗಿತ್ತು.`,
  },
};

export const STRINGS: Record<Lang, Strings> = { en, kn };
