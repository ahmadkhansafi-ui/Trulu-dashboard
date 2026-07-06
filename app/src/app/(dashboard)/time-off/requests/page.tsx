"use client";

import { useApp } from "@/lib/store";
import { filteredRequestRows, reqTabCounts } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { EmptyState } from "@/components/ui/EmptyState";
import { RecordTimeOffModal } from "@/components/modals/RecordTimeOffModal";

export default function TimeOffRequestsPage() {
  const { state, setReqTab, toggleReq, toggleReqAll, bulkApprove, bulkDecline, reqAct, openRecord } = useApp();
  const tabs = reqTabCounts(state);
  const rows = filteredRequestRows(state);
  const pendingIds = state.requests.filter((r) => r.status === "Pending").map((r) => r.id);
  const selCount = Object.keys(state.selReq).length;
  const allChecked = pendingIds.length > 0 && pendingIds.every((id) => state.selReq[id]);

  return (
    <div>
      <PageHeader
        icon="timeoff"
        accent="var(--coral)"
        title="Time off requests"
        subtitle='"Can you re-send your PTO request?" Never again.'
        actions={<Button size="sm" onClick={openRecord}>Record time off</Button>}
      />

      <div className="my-5 flex flex-wrap items-center gap-2.5">
        <div className="flex flex-wrap gap-1 rounded-full bg-(--grey-100) p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setReqTab(t.key)}
              className="cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] font-bold"
              style={{ background: state.reqTab === t.key ? "var(--ink)" : "transparent", color: state.reqTab === t.key ? "#fff" : "var(--grey-500)" }}
            >
              {t.label} · {t.count}
            </button>
          ))}
        </div>
        {selCount > 0 && (
          <div className="ml-auto flex items-center gap-2">
            <span className="text-[12.5px] font-semibold text-(--grey-500)">{selCount} selected</span>
            <button type="button" onClick={bulkApprove} className="cursor-pointer rounded-full border-none bg-green px-3.5 py-1.5 text-[12.5px] font-bold text-white hover:brightness-[1.06]">Approve</button>
            <button type="button" onClick={bulkDecline} className="cursor-pointer rounded-full border-none bg-coral px-3.5 py-1.5 text-[12.5px] font-bold text-white hover:brightness-[1.06]">Decline</button>
          </div>
        )}
      </div>

      <div className="overflow-x-auto rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <table className="w-full min-w-[820px] border-collapse">
          <thead>
            <tr className="bg-(--grey-100)">
              <th className="w-8.5 py-2.5 pl-4.5 pr-2.5">
                <input type="checkbox" aria-label="Select all pending" checked={allChecked} onChange={toggleReqAll} className="h-3.5 w-3.5 cursor-pointer accent-[var(--trulu-blue)]" />
              </th>
              <th className="px-3 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Team member</th>
              <th className="px-3 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Policy</th>
              <th className="px-3 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Date</th>
              <th className="px-3 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Description</th>
              <th className="px-3 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Amount</th>
              <th className="px-3 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Balance</th>
              <th className="px-4.5 py-2.5 text-right text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-(--blue-50)">
                <td className="border-t border-(--grey-100) py-2.5 pl-4.5 pr-2.5">
                  {row.canAct && (
                    <input type="checkbox" aria-label="Select request" checked={row.checked} onChange={() => toggleReq(row.id)} className="h-3.5 w-3.5 cursor-pointer accent-[var(--trulu-blue)]" />
                  )}
                </td>
                <td className="border-t border-(--grey-100) px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar color={row.color} initials={row.initials} size={28} />
                    <span className="whitespace-nowrap text-[13.5px] font-bold">{row.name}</span>
                  </div>
                </td>
                <td className="border-t border-(--grey-100) px-3 py-2.5 text-[13px] text-(--ink-soft)">{row.policy}</td>
                <td className="border-t border-(--grey-100) px-3 py-2.5 whitespace-nowrap text-[13px] text-(--ink-soft)">{row.range}</td>
                <td className="max-w-[170px] truncate border-t border-(--grey-100) px-3 py-2.5 text-[13px] text-(--grey-500)">{row.note}</td>
                <td className="border-t border-(--grey-100) px-3 py-2.5 text-[13px] font-bold">{row.hours}</td>
                <td className="border-t border-(--grey-100) px-3 py-2.5 text-[13px] text-(--ink-soft)">{row.balance}</td>
                <td className="whitespace-nowrap border-t border-(--grey-100) px-4.5 py-2.5 text-right">
                  {row.canAct && (
                    <span className="inline-flex gap-1.5">
                      <button type="button" onClick={() => reqAct(row.id, "approve")} className="cursor-pointer rounded-full border border-green bg-(--surface) px-3 py-1 text-xs font-bold text-[#0F9578] hover:bg-[#DCF5EE]">Approve</button>
                      <button type="button" onClick={() => reqAct(row.id, "decline")} className="cursor-pointer rounded-full border border-coral bg-(--surface) px-3 py-1 text-xs font-bold text-[#D5493C] hover:bg-[#FFE7E4]">Decline</button>
                    </span>
                  )}
                  {row.done && <StatusPill label={row.status} bg={row.pillBg} fg={row.pillFg} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <EmptyState
            title="Nothing here"
            body="No requests with this status. Record time off on someone's behalf any time."
            cta={<Button size="sm" variant="outline" onClick={openRecord}>Record time off</Button>}
          />
        )}
      </div>

      <RecordTimeOffModal />
    </div>
  );
}
