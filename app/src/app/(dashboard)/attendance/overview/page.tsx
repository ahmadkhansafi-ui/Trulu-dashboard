"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { attendanceLive, punchRowsFor } from "@/lib/selectors";
import { fmtD } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { Avatar } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { EmptyState } from "@/components/ui/EmptyState";

export default function AttendanceOverviewPage() {
  const { state, onAttDate } = useApp();
  const { clockedIn, clockedNames } = attendanceLive(state);
  const rows = punchRowsFor(state);

  return (
    <div>
      <PageHeader
        icon="attendance"
        accent="var(--amber)"
        title="Attendance"
        subtitle="Live punches from your kiosks."
        actions={
          <Link href="/attendance/kiosks" className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4.5 py-2 text-[13.5px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
            Manage kiosks
          </Link>
        }
      />

      <div className="relative mt-5 flex items-center gap-4 overflow-hidden rounded-[20px] p-5" style={{ background: "var(--grad-brand)" }}>
        <span className="h-2.5 w-2.5 flex-none rounded-full bg-white" style={{ animation: "pulse 1.4s ease infinite" }} />
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-[.08em] text-white/80">Currently clocked in</div>
          <div className="font-display text-3xl font-extrabold text-white">{clockedIn}</div>
        </div>
        <div className="ml-auto max-w-[50%] text-right text-[13px] text-white/90">{clockedNames}</div>
      </div>

      <div className="mb-2.5 mt-5.5 flex flex-wrap items-center gap-3">
        <div className="text-[15px] font-extrabold">Punches</div>
        <span className="text-[13px] text-(--grey-500)">{fmtD(state.attDate)}</span>
        <input
          type="date"
          aria-label="Punch date"
          value={state.attDate}
          onChange={(e) => onAttDate(e.target.value)}
          className="ml-auto h-9 rounded-full border border-(--border-strong) bg-(--surface) px-3 text-[13px] outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-(--grey-100)">
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Team member</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Punch type</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Time</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Kiosk</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.k} className="hover:bg-(--blue-50)">
                <td className="border-t border-(--grey-100) px-4.5 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar color={row.color} initials={row.initials} size={28} />
                    <span className="text-[13.5px] font-bold">{row.name}</span>
                  </div>
                </td>
                <td className="border-t border-(--grey-100) px-4.5 py-3"><StatusPill label={row.type} bg={row.typeBg} fg={row.typeFg} /></td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.time}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.kiosk}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <EmptyState title="No punches on this date" body="Pick another date, or set up a kiosk so the team can clock in." />
        )}
      </div>
    </div>
  );
}
