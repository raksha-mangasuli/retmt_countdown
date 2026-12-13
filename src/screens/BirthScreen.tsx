import { useState } from "react";
import {
  DEFAULT_RETIREMENT_AGE,
  MAX_RETIREMENT_AGE,
  MIN_RETIREMENT_AGE,
  isRealDate,
} from "../lib/retirement";
import { STRINGS, monthName, type Lang } from "../lib/i18n";
import type { Profile } from "../lib/storage";
import { CalendarCard } from "../components/CalendarCard";

type Props = {
  lang: Lang;
  initial: Profile | null;
  onDone: (p: Profile) => void;
  onCancel?: () => void;
};

export function BirthScreen({ lang, initial, onDone, onCancel }: Props) {
  const t = STRINGS[lang].birth;
  const thisYear = new Date().getFullYear();
  const [day, setDay] = useState(initial ? String(initial.day) : "");
  const [month, setMonth] = useState(initial ? String(initial.month) : "");
  const [year, setYear] = useState(initial ? String(initial.year) : "");
  const [age, setAge] = useState(initial?.retireAge ?? DEFAULT_RETIREMENT_AGE);
  const [errorKey, setErrorKey] = useState<"errPick" | "errDate" | null>(null);

  const years: number[] = [];
  for (let y = thisYear - 30; y >= thisYear - 85; y--) years.push(y);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!day || !month || !year) {
      setErrorKey("errPick");
      return;
    }
    const d = Number(day), m = Number(month), y = Number(year);
    if (!isRealDate(y, m, d)) {
      setErrorKey("errDate");
      return;
    }
    setErrorKey(null);
    onDone({ year: y, month: m, day: d, retireAge: age });
  }

  return (
    <CalendarCard label={t.eyebrow}>
      <form className="form" onSubmit={submit} noValidate>
        <h1>{t.title}</h1>

        <div className="fields">
          <label className="field">
            <span>{t.day}</span>
            <select value={day} onChange={(e) => setDay(e.target.value)}>
              <option value="">{t.pick}</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t.month}</span>
            <select value={month} onChange={(e) => setMonth(e.target.value)}>
              <option value="">{t.pick}</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>{monthName(lang, m)}</option>
              ))}
            </select>
          </label>
          <label className="field field-year">
            <span>{t.year}</span>
            <select value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">{t.pick}</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="age-row">
          <span className="age-label">{t.retireAge}</span>
          <div className="stepper">
            <button
              type="button"
              aria-label={t.less}
              onClick={() => setAge((a) => Math.max(MIN_RETIREMENT_AGE, a - 1))}
            >
              &minus;
            </button>
            <output aria-live="polite">{age}</output>
            <button
              type="button"
              aria-label={t.more}
              onClick={() => setAge((a) => Math.min(MAX_RETIREMENT_AGE, a + 1))}
            >
              +
            </button>
          </div>
        </div>

        {errorKey && <p className="error" role="alert">{t[errorKey]}</p>}

        <button className="primary" type="submit">{t.submit}</button>
        {onCancel && (
          <button className="link" type="button" onClick={onCancel}>{t.back}</button>
        )}
        <p className="privacy">{t.privacy}</p>
      </form>
    </CalendarCard>
  );
}
