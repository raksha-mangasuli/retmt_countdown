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
      <div className="pad" role="group" aria-label={t.daysAria(fmt(s.days))}>
        <span className="pad-under pad-under-3" aria-hidden="true" />
        <span className="pad-under pad-under-2" aria-hidden="true" />
        <span className="pad-under pad-under-1" aria-hidden="true" />
        <div className="pad-top">
          <span className="pad-ring pad-ring-l" aria-hidden="true" />
          <span className="pad-ring pad-ring-r" aria-hidden="true" />
          <div className="pad-band" aria-hidden="true">{t.padLabel}</div>
          <div className="pad-body" aria-hidden="true">
            <p className="pad-num">{fmt(s.days)}</p>
            <p className="pad-tear">{t.tear}</p>
          </div>
          <span className="pad-curl" aria-hidden="true" />
        </div>
      </div>
      <p className="pad-note">{t.thinner}</p>

      <div className="perf-line" aria-hidden="true" />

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

      <button className="link" onClick={onEdit}>{t.change}</button>
    </CalendarCard>
  );
}
