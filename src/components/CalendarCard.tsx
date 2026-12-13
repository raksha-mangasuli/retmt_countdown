import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode; bodyClass?: string };

/** The tear-off calendar: two sheets peeking out behind, binder rings, green header band. */
export function CalendarCard({ label, children, bodyClass = "" }: Props) {
  return (
    <div className="cal">
      <div className="sheet sheet-1" aria-hidden="true" />
      <div className="sheet sheet-2" aria-hidden="true" />
      <section className="cal-front">
        <span className="ring ring-l" aria-hidden="true" />
        <span className="ring ring-r" aria-hidden="true" />
        <div className="band">{label}</div>
        <div className={`cal-body ${bodyClass}`}>{children}</div>
      </section>
    </div>
  );
}
