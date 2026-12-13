import { useEffect, useState } from "react";
import { summarize } from "../lib/retirement";
import { STRINGS, formatLong, formatNumber, type Lang } from "../lib/i18n";
import type { Profile } from "../lib/storage";
import { CalendarCard } from "../components/CalendarCard";

type Props = { lang: Lang; profile: Profile; onEdit: () => void };

export function CountdownScreen({ lang, profile, onEdit }: Props) {
  const t = STRINGS[lang].count;

  // Refresh when the app is opened again on a new day.
  const [today, setToday] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setToday(new Date());
    document.addEventListener("visibilitychange", refresh);
    const timer = window.setInterval(refresh, 60 * 60 * 1000);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      window.clearInterval(timer);
    };
  }, []);

  const birth = new Date(profile.year, profile.month - 1, profile.day);
  const s = summarize(birth, profile.retireAge, today);
  const dateText = formatLong(lang, s.retirementDate);
  const fmt = (n: number) => formatNumber(lang, n);

  if (s.retired) {
    return (
      <CalendarCard label={t.retiredTitle}>
        <div className="retired">
          <p className="retired-note">{t.retiredBody}</p>
          <p className="muted">{t.retiredDate(dateText)}</p>
          <button className="link" onClick={onEdit}>{t.change}</button>
        </div>
      </CalendarCard>
    );
  }

  return (
    <CalendarCard label={t.eyebrow} bodyClass="count">
      <p className="hero" aria-label={t.daysAria(fmt(s.days))}>{fmt(s.days)}</p>

      <div className="perf" aria-hidden="true" />

      <div className="stats">
        <div className="stat">
          <span className="stat-num">{fmt(s.weeks)}</span>
          <span className="stat-unit">{t.weeks(s.weeks)}</span>
          {s.weeksExtraDays > 0 && <span className="stat-extra">{t.andDays(s.weeksExtraDays)}</span>}
        </div>
        <div className="stat">
          <span className="stat-num">{fmt(s.months)}</span>
          <span className="stat-unit">{t.months(s.months)}</span>
          {s.monthsExtraDays > 0 && <span className="stat-extra">{t.andDays(s.monthsExtraDays)}</span>}
        </div>
      </div>

      <div className="dots-wrap">
        <div className="dots" aria-hidden="true">
          {Array.from({ length: s.weeks }, (_, i) => (
            <span key={i} className="dot" />
          ))}
          {s.weeksExtraDays > 0 && <span className="dot half" />}
        </div>
        <p className="dots-note">{t.dotsNote(s.weeksExtraDays)}</p>
      </div>

      <div className="stamp">
        <span className="stamp-label">{t.stamp}</span>
        <span className="stamp-date">{dateText}</span>
      </div>

      <div className="cheer">
        <p>{t.mondaysLine(fmt(s.mondays), fmt(s.weekends))}</p>
        <p className="closer">{t.closer}</p>
      </div>

      <button className="link" onClick={onEdit}>{t.change}</button>
    </CalendarCard>
  );
}
