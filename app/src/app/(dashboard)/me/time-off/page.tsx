"use client";

import { useApp } from "@/lib/store";
import { myBalances, reqRow } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { EmptyState } from "@/components/ui/EmptyState";
import { RecordTimeOffModal } from "@/components/modals/RecordTimeOffModal";

export default function MyTimeOffPage() {
  const { state, me, openMyRecord, reqAct } = useApp();
  const balances = myBalances(state, me.id);
  const myRequests = state.requests.filter((r) => r.emp === me.id).map((r) => reqRow(state, r));

  return (
    <div>
      <PageHeader
        icon="timeoff"
        accent="var(--coral)"
        title="My time off"
        subtitle="Balances and requests, no email threads."
        actions={<Button size="sm" onClick={openMyRecord}>Request time off</Button>}
      />

      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3">
        {balances.map((b) => (
          <div key={b.name} className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-4 shadow-[var(--shadow-sm)]">
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: b.color }} /><span className="text-[10.5px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">{b.name}</span></div>
            <div className="mt-1.5 font-display text-2xl font-extrabold">{b.val}</div>
            <div className="text-xs text-(--grey-500)">{b.sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
        <div className="mb-2 text-[15px] font-extrabold">My requests</div>
        {myRequests.length === 0 && <EmptyState title="No requests yet" body="Planning a break? Request time off and your manager will review it." />}
        {myRequests.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center gap-3 border-t border-(--grey-100) py-2.5 first:border-t-0">
            <span className="text-[13.5px] font-bold">{r.policy}</span>
            <span className="text-[13px] text-(--grey-500)">{r.range}</span>
            <span className="text-[13px] text-(--grey-500)">{r.hours}</span>
            <span className="ml-auto"><StatusPill label={r.status} bg={r.pillBg} fg={r.pillFg} /></span>
            {r.canAct && (
              <button type="button" onClick={() => reqAct(r.id, "cancel")} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-coral hover:text-[#D5493C]">
                Cancel
              </button>
            )}
          </div>
        ))}
      </div>

      <RecordTimeOffModal />
    </div>
  );
}
