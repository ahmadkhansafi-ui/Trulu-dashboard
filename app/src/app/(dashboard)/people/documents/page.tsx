"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { DOC_TYPES } from "@/lib/mockData";
import { docStats, docTabCounts, filteredDocRows } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";
import { Avatar } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { EmptyState } from "@/components/ui/EmptyState";

export default function DocumentsPage() {
  const { state, setDocTab, onDocTpl, onDocQ, remindDoc } = useApp();
  const stats = docStats(state);
  const tabs = docTabCounts(state);
  const rows = filteredDocRows(state);

  return (
    <div>
      <PageHeader
        icon="docs"
        accent="var(--purple)"
        title="Documents"
        subtitle="Credentials and compliance across the team — expiring items float to the top."
        actions={
          <Link href="/settings/templates" className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4.5 py-2 text-[13.5px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
            Manage templates
          </Link>
        }
      />

      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        {stats.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setDocTab(s.key)}
            className="cursor-pointer rounded-2xl border p-3.5 text-left transition-transform hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
            style={{
              borderColor: s.active ? s.color : "var(--border-subtle)",
              background: s.active ? `color-mix(in srgb, ${s.color} 12%, var(--surface))` : "var(--surface)",
            }}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              <span className="text-[11px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">{s.label}</span>
            </div>
            <div className="mt-1.5 font-display text-[26px] font-extrabold" style={{ color: s.color }}>{s.count}</div>
          </button>
        ))}
      </div>

      <div className="my-3.5 flex flex-wrap items-center gap-2.5">
        <div className="flex flex-wrap gap-1 rounded-full bg-(--grey-100) p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setDocTab(t.key)}
              className="cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] font-bold"
              style={{ background: state.docTab === t.key ? "var(--ink)" : "transparent", color: state.docTab === t.key ? "#fff" : "var(--grey-500)" }}
            >
              {t.label} · {t.count}
            </button>
          ))}
        </div>
        <select
          aria-label="Filter by template"
          value={state.docTpl}
          onChange={(e) => onDocTpl(e.target.value)}
          className="h-9 cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3 text-[13px] text-(--ink-soft) outline-none"
        >
          <option value="all">All document types</option>
          {DOC_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <input
          aria-label="Search documents"
          placeholder={`Search employee or document…`}
          value={state.docQ}
          onChange={(e) => onDocQ(e.target.value)}
          className="h-9 max-w-[300px] min-w-[200px] flex-1 rounded-full border border-(--border-strong) bg-(--surface) px-3.5 text-[13px] outline-none focus:border-trulu-cyan focus:shadow-[var(--ring)]"
        />
      </div>

      <div className="overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-(--grey-100)">
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Employee</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Document</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Status</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Expiry</th>
              <th className="px-4.5 py-2.5 text-right text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-(--blue-50)">
                <td className="border-t border-(--grey-100) px-4.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar color={row.color} initials={row.initials} size={28} />
                    <span className="text-[13.5px] font-bold">{row.empName}</span>
                  </div>
                </td>
                <td className="border-t border-(--grey-100) px-4.5 py-2.5 text-[13.5px] text-(--ink-soft)">{row.tpl}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-2.5"><StatusPill label={row.status} bg={row.pillBg} fg={row.pillFg} dot /></td>
                <td className="border-t border-(--grey-100) px-4.5 py-2.5 text-[13px] font-semibold" style={{ color: row.expiryColor }}>{row.expiryLabel}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-2.5 text-right">
                  {row.showRemind && (
                    <button type="button" onClick={() => remindDoc(row.id)} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-xs font-bold text-trulu-blue hover:border-trulu-blue">
                      Remind
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <EmptyState title="No documents here" body="Try another status tab, or clear the template filter and search." />
        )}
      </div>
    </div>
  );
}
