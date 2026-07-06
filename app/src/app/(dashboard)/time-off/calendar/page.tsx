"use client";

import { useApp } from "@/lib/store";
import { calendarGrid } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";

export default function TimeOffCalendarPage() {
  const { state, calPrev, calNext, calToday } = useApp();
  const { cells, dows, title } = calendarGrid(state);

  return (
    <div>
      <PageHeader
        icon="timeoff"
        accent="var(--coral)"
        title="Who's out"
        subtitle="Approved and pending time off, plus company holidays."
        actions={
          <div className="flex items-center gap-2">
            <button type="button" onClick={calPrev} aria-label="Previous month" className="h-8 w-8 cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) text-(--ink-soft)">‹</button>
            <span className="min-w-[130px] text-center text-[14px] font-extrabold">{title}</span>
            <button type="button" onClick={calNext} aria-label="Next month" className="h-8 w-8 cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) text-(--ink-soft)">›</button>
            <button type="button" onClick={calToday} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-[12.5px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">Today</button>
          </div>
        }
      />

      <div className="mt-5 overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <div className="grid grid-cols-7 border-b border-(--grey-100) bg-(--grey-100)">
          {dows.map((d) => (
            <div key={d} className="px-2 py-2 text-center text-[11px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((cell, i) => (
            <div key={i} className="min-h-[96px] border-b border-r border-(--grey-100) p-1.5" style={{ background: cell.bg }}>
              {cell.today ? (
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-trulu-blue text-[12px] font-bold text-white">{cell.d}</div>
              ) : (
                <div className="px-0.5 text-[12px] font-semibold" style={{ color: cell.numColor }}>{cell.d}</div>
              )}
              <div className="mt-1 flex flex-col gap-0.5">
                {cell.items.map((it, j) => (
                  <div key={j} className="truncate rounded px-1.5 py-0.5 text-[10.5px] font-bold" style={{ background: it.bg, color: it.fg }}>{it.label}</div>
                ))}
                {cell.more && <div className="px-1.5 text-[10px] font-bold text-(--grey-500)">{cell.more}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-4">
        <Legend color="#DCF5EE" border="#0F9578" label="Approved" />
        <Legend color="#FFF1D6" border="#A96F00" label="Pending" />
        <Legend color="var(--blue-100)" border="var(--blue-700)" label="Company holiday" />
      </div>
    </div>
  );
}

function Legend({ color, border, label }: { color: string; border: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[12.5px] text-(--ink-soft)">
      <span className="h-3.5 w-3.5 rounded" style={{ background: color, border: `1.5px solid ${border}` }} />
      {label}
    </div>
  );
}
