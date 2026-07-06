"use client";

import { useApp } from "@/lib/store";
import { fullName } from "@/lib/format";
import { Modal } from "@/components/ui/Modal";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

export function RecordTimeOffModal() {
  const { state, me, closeRecord, recSetField, saveRecord } = useApp();
  const r = state.rec;
  const activePolicies = state.policies.filter((p) => p.status === "Active");

  return (
    <Modal
      open={r.open}
      onClose={closeRecord}
      title={r.mine ? "Request time off" : "Record time off"}
      ariaLabel={r.mine ? "Request time off" : "Record time off"}
      footer={
        <>
          <button type="button" onClick={closeRecord} className="ml-auto cursor-pointer border-none bg-transparent px-3 py-2 text-[13px] font-bold text-(--grey-500)">Cancel</button>
          <Button onClick={saveRecord}>{r.mine ? "Submit request" : "Record — auto-approve"}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {!r.mine && (
          <Field label="Employee" error={r.errors.emp}>
            <Select value={r.emp} onChange={(e) => recSetField("emp", e.target.value)}>
              <option value="">Choose an employee…</option>
              {state.employees.map((e) => (
                <option key={e.id} value={e.id}>{fullName(e)}</option>
              ))}
            </Select>
          </Field>
        )}
        {r.mine && (
          <div className="rounded-xl bg-(--blue-50) px-3.5 py-2.5 text-[13px] text-(--ink-soft)">
            Requesting as <strong>{fullName(me)}</strong> — your manager will review it.
          </div>
        )}
        <Field label="Policy">
          <Select value={r.policy} onChange={(e) => recSetField("policy", e.target.value)}>
            {activePolicies.map((p) => <option key={p.id}>{p.name}</option>)}
          </Select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="From" error={r.errors.from}>
            <TextInput type="date" value={r.from} onChange={(e) => recSetField("from", e.target.value)} />
          </Field>
          <Field label="To" error={r.errors.to}>
            <TextInput type="date" value={r.to} onChange={(e) => recSetField("to", e.target.value)} />
          </Field>
        </div>
        <Field label="Hours" error={r.errors.hours} helper="Defaults to 8h per weekday in the range — adjust if needed.">
          <TextInput placeholder="8" value={r.hours} onChange={(e) => recSetField("hours", e.target.value)} />
        </Field>
        <Field label="Note (optional)">
          <TextArea rows={2} placeholder="Anything the team should know?" value={r.note} onChange={(e) => recSetField("note", e.target.value)} />
        </Field>
        {!r.mine && (
          <div className="rounded-xl bg-(--blue-50) px-3.5 py-2.5 text-[13px] text-(--ink-soft)">
            Recorded time off is approved automatically — no review step.
          </div>
        )}
      </div>
    </Modal>
  );
}
