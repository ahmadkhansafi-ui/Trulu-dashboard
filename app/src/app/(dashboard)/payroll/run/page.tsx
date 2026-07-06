"use client";

import { useApp } from "@/lib/store";
import { payrollRow } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { Modal } from "@/components/ui/Modal";
import { Field, TextInput } from "@/components/ui/Field";

export default function RunPayrollPage() {
  const { state, openRun, closeRun, prSetField, createRun, reviewRun } = useApp();
  const upcoming = state.runs.filter((r) => r.status !== "Paid").map(payrollRow);
  const history = state.runs.filter((r) => r.status === "Paid").map(payrollRow);
  const pr = state.pr;

  return (
    <div>
      <PageHeader
        icon="payroll"
        accent="var(--green)"
        title="Run payroll"
        subtitle="Payday, sorted."
        actions={<Button size="sm" onClick={openRun}>New payroll run</Button>}
      />

      <div className="mb-2.5 mt-5.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Upcoming & active</div>
      {upcoming.length === 0 && (
        <div className="rounded-2xl border border-dashed border-(--border-strong) bg-(--surface) px-5 py-8.5 text-center">
          <div className="text-[15px] font-extrabold">No active runs</div>
          <div className="mt-1.5 text-[13px] text-(--grey-500)">Start a new payroll run — all eligible employees are added automatically.</div>
        </div>
      )}
      <div className="flex flex-col gap-2.5">
        {upcoming.map((run) => (
          <div key={run.id} className="flex flex-wrap items-center gap-3.5 rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
            <div className="min-w-0">
              <div className="text-[15px] font-extrabold">{run.period}</div>
              <div className="mt-0.5 text-[12.5px] text-(--grey-500)">Pay date {run.pay} · {run.emps}</div>
            </div>
            <StatusPill label={run.status} bg={run.pillBg} fg={run.pillFg} />
            <div className="ml-auto flex items-center gap-3.5">
              <span className="font-display text-[17px] font-extrabold">{run.total}</span>
              <button type="button" onClick={reviewRun} className="cursor-pointer rounded-full border-none bg-trulu-blue px-4.5 py-2 text-[12.5px] font-bold text-white hover:brightness-[1.06]">
                Review & submit
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-2.5 mt-6 text-[11px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Payroll history</div>
      <div className="overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-(--grey-100)">
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Pay period</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Pay date</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Employees</th>
              <th className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Status</th>
              <th className="px-4.5 py-2.5 text-right text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Total</th>
            </tr>
          </thead>
          <tbody>
            {history.map((run) => (
              <tr key={run.id} className="hover:bg-(--blue-50)">
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] font-bold">{run.period}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{run.pay}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{run.emps}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-3"><StatusPill label={run.status} bg={run.pillBg} fg={run.pillFg} /></td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-right text-[13.5px] font-extrabold">{run.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={pr.open}
        onClose={closeRun}
        title="New payroll run"
        ariaLabel="New payroll run"
        footer={
          <>
            <button type="button" onClick={closeRun} className="ml-auto cursor-pointer border-none bg-transparent px-3 py-2 text-[13px] font-bold text-(--grey-500)">Cancel</button>
            <Button onClick={createRun}>Create run</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Field label="Period start" error={pr.errors.start}>
            <TextInput type="date" value={pr.start} onChange={(e) => prSetField("start", e.target.value)} />
          </Field>
          <Field label="Period end" error={pr.errors.end}>
            <TextInput type="date" value={pr.end} onChange={(e) => prSetField("end", e.target.value)} />
          </Field>
          <Field label="Pay date" error={pr.errors.payDate}>
            <TextInput type="date" value={pr.payDate} onChange={(e) => prSetField("payDate", e.target.value)} />
          </Field>
          <div className="rounded-xl bg-(--blue-50) px-3.5 py-2.5 text-[13px] text-(--ink-soft)">
            All eligible employees are added automatically. You&apos;ll review every line before submitting.
          </div>
        </div>
      </Modal>
    </div>
  );
}
