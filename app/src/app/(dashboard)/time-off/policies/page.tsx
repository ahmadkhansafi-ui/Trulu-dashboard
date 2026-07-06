"use client";

import { useApp } from "@/lib/store";
import { pill } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { Modal } from "@/components/ui/Modal";
import { WizardSteps } from "@/components/ui/WizardSteps";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Field";
import { RadioCard, RadioRow } from "@/components/ui/RadioCard";
import { Toggle } from "@/components/ui/Toggle";
import { Avatar } from "@/components/ui/Card";
import { fullName, initials } from "@/lib/format";

export default function PoliciesPage() {
  const {
    state, openPol, polClose, polBack, polSetField, polChoose, polCarry, polToggle, polToggleEmp, polNext,
  } = useApp();
  const p = state.pol;
  const enrolledCount = Object.values(p.enrolled).filter(Boolean).length;

  return (
    <div>
      <PageHeader
        icon="docs"
        accent="var(--coral)"
        title="Policies"
        subtitle="The rules behind every balance and accrual."
        actions={<Button size="sm" onClick={openPol}>Add policy</Button>}
      />

      <div className="mt-5 overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-(--grey-100)">
              {["Name", "Type", "Allowance", "Accrual", "Paid", "Enrolled", "Status"].map((h) => (
                <th key={h} className="px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.policies.map((row) => {
              const pl = pill(row.status);
              return (
                <tr key={row.id} className="hover:bg-(--blue-50)">
                  <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] font-bold">{row.name}</td>
                  <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.type}</td>
                  <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.allowance}</td>
                  <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.accrual}</td>
                  <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.paid ? "Paid" : "Unpaid"}</td>
                  <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.enrolled} employees</td>
                  <td className="border-t border-(--grey-100) px-4.5 py-3"><StatusPill label={row.status} bg={pl.bg} fg={pl.fg} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal
        open={p.open}
        onClose={polClose}
        title="Add policy"
        ariaLabel="Add policy"
        width={560}
        footer={
          <>
            {p.step > 1 && (
              <button type="button" onClick={polBack} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4 py-2 text-[13px] font-bold text-(--ink-soft)">Back</button>
            )}
            <button type="button" onClick={polClose} className="ml-auto cursor-pointer border-none bg-transparent px-3 py-2 text-[13px] font-bold text-(--grey-500)">Cancel</button>
            <Button onClick={polNext}>{p.step === 3 ? "Create policy" : "Continue"}</Button>
          </>
        }
      >
        <WizardSteps steps={["Basics", "Accrual & limits", "Enroll employees"]} current={p.step} />

        {p.step === 1 && (
          <div className="flex flex-col gap-4">
            <Field label="Policy name" error={p.errors.name}>
              <TextInput placeholder="Summer Fridays" value={p.name} onChange={(e) => polSetField("name", e.target.value)} />
            </Field>
            <Field label="Type">
              <Select value={p.type} onChange={(e) => polSetField("type", e.target.value)}>
                <option>Vacation</option>
                <option>Sick</option>
                <option>Leave</option>
                <option>Holiday</option>
                <option>Other</option>
              </Select>
            </Field>
            <Field label="Description">
              <TextArea rows={2} placeholder="What is this policy for?" value={p.desc} onChange={(e) => polSetField("desc", e.target.value)} />
            </Field>
            <div className="flex gap-3">
              <RadioCard selected={p.limited === "limited"} onClick={() => polChoose("limited")} title="Limited" desc="A set number of hours per year, with accrual and carryover rules." />
              <RadioCard selected={p.limited === "unlimited"} onClick={() => polChoose("unlimited")} title="Unlimited" desc="No cap — every request still goes through approval." />
            </div>
            <div className="flex items-center gap-3">
              <Toggle on={p.paid} onClick={() => polToggle("paid")} label="Paid time off" />
              <span className="text-[13px] font-semibold">Paid time off</span>
            </div>
            <div className="text-xs text-(--grey-500)">Paid/unpaid and Limited/Unlimited can&apos;t change after creation.</div>
          </div>
        )}

        {p.step === 2 && (
          <div className="flex flex-col gap-4">
            {p.limited === "limited" ? (
              <>
                <Field label="Accrual method">
                  <Select value={p.accrual} onChange={(e) => polSetField("accrual", e.target.value)}>
                    <option>Lump sum on Jan 1</option>
                    <option>Lump sum on hire anniversary</option>
                    <option>Accrue per pay period</option>
                    <option>Accrue per hour worked</option>
                  </Select>
                </Field>
                <Field label="Hours per year" error={p.errors.hours}>
                  <TextInput placeholder="80" value={p.hours} onChange={(e) => polSetField("hours", e.target.value)} />
                </Field>
                <Field label="Unused hours at year end">
                  <div className="flex flex-col gap-2">
                    <RadioRow selected={p.carry === "all"} onClick={() => polCarry("all")}>Keep all — full balance carries over</RadioRow>
                    <RadioRow selected={p.carry === "some"} onClick={() => polCarry("some")}>
                      <span className="flex items-center gap-2">
                        Keep some — up to
                        <TextInput className="h-7 w-16 px-2 text-center" value={p.carryMax} onChange={(e) => polSetField("carryMax", e.target.value)} onClick={(e) => e.stopPropagation()} />
                        hours
                      </span>
                    </RadioRow>
                    <RadioRow selected={p.carry === "lose"} onClick={() => polCarry("lose")}>Lose it — balance resets to zero</RadioRow>
                  </div>
                </Field>
                <Field label="Maximum balance (optional)">
                  <TextInput placeholder="No maximum" value={p.maxBal} onChange={(e) => polSetField("maxBal", e.target.value)} />
                </Field>
              </>
            ) : (
              <div className="rounded-xl bg-(--blue-50) px-3.5 py-2.5 text-[13px] text-(--ink-soft)">
                Unlimited policies don&apos;t accrue — skip ahead to enrollment.
              </div>
            )}
            <div className="flex items-center gap-3">
              <Toggle on={p.autoEnroll} onClick={() => polToggle("autoEnroll")} label="Automatically enroll new hires" />
              <span className="text-[13px] font-semibold">Automatically enroll new hires</span>
            </div>
            <div className="flex items-center gap-3">
              <Toggle on={p.active} onClick={() => polToggle("active")} label="Policy is active" />
              <span className="text-[13px] font-semibold">Policy is active</span>
            </div>
          </div>
        )}

        {p.step === 3 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="text-[13px] text-(--grey-500)">Choose who&apos;s enrolled from day one.</div>
              <span className="ml-auto rounded-full bg-(--blue-50) px-2.5 py-1 text-[11.5px] font-extrabold text-trulu-blue">{enrolledCount} selected</span>
            </div>
            <div className="flex max-h-72 flex-col gap-1 overflow-y-auto">
              {state.employees.map((e) => (
                <label key={e.id} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-(--grey-100)">
                  <input type="checkbox" aria-label="Enroll" checked={!!p.enrolled[e.id]} onChange={() => polToggleEmp(e.id)} className="h-3.5 w-3.5 cursor-pointer accent-[var(--trulu-blue)]" />
                  <Avatar color={e.color} initials={initials(e)} size={26} />
                  <span className="text-[13px] font-semibold">{fullName(e)}</span>
                  <span className="ml-auto text-xs text-(--grey-500)">{e.title}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
