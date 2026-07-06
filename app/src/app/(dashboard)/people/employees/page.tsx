"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { ORG_NAME } from "@/lib/mockData";
import { EMP_PAGE_SIZE, filteredEmployees } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Field, Select, TextInput } from "@/components/ui/Field";
import { WizardSteps } from "@/components/ui/WizardSteps";
import { EmptyState } from "@/components/ui/EmptyState";

export default function EmployeesPage() {
  const {
    state, onEmpQ, onEmpWT, onEmpSort, empPage, openAddEmp, openInvites,
    wizClose, wizSetField, wizNext, wizBack, wizDone, closeInvites, resendInvite, revokeInvite,
  } = useApp();
  const router = useRouter();

  const list = filteredEmployees(state);
  const pages = Math.max(1, Math.ceil(list.length / EMP_PAGE_SIZE));
  const page = Math.min(state.emp.page, pages - 1);
  const rows = list.slice(page * EMP_PAGE_SIZE, page * EMP_PAGE_SIZE + EMP_PAGE_SIZE);
  const arrow = (k: string) => (state.emp.sortKey === k ? (state.emp.sortDir === 1 ? "↑" : "↓") : "");

  const w = state.wiz;
  const activeTemplates = state.templates.filter((t) => !t.archived);
  const wizDocs = state.templates.find((t) => t.name === w.docsTemplate)?.docs ?? [];

  return (
    <div>
      <PageHeader
        icon="people"
        accent="var(--purple)"
        title="Employees"
        subtitle={`Everyone at ${ORG_NAME}, in one place.`}
        actions={
          <>
            <button
              type="button"
              onClick={openInvites}
              className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4.5 py-2 text-[13.5px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue"
            >
              Pending invites ({state.invites.length})
            </button>
            <Button size="sm" onClick={openAddEmp}>Add employee</Button>
          </>
        }
      />

      <div className="my-5 flex flex-wrap gap-2.5">
        <input
          aria-label="Search employees"
          placeholder="Search by name or job title…"
          value={state.emp.q}
          onChange={(e) => onEmpQ(e.target.value)}
          className="h-[38px] max-w-[360px] min-w-[220px] flex-1 rounded-full border border-(--border-strong) bg-(--surface) px-3.5 text-[13.5px] outline-none focus:border-trulu-cyan focus:shadow-[var(--ring)]"
        />
        <select
          aria-label="Filter by worker type"
          value={state.emp.wt}
          onChange={(e) => onEmpWT(e.target.value)}
          className="h-[38px] cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3 text-[13.5px] text-(--ink-soft) outline-none"
        >
          <option value="all">All worker types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contractor">Contractor</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-(--grey-100)">
              {(["name", "title", "wtype"] as const).map((k) => (
                <th
                  key={k}
                  onClick={() => onEmpSort(k)}
                  className="cursor-pointer select-none px-4.5 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)"
                >
                  {k === "name" ? "Name" : k === "title" ? "Job title" : "Worker type"} {arrow(k)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                onClick={() => router.push(`/people/employees/${row.id}`)}
                className="cursor-pointer hover:bg-(--blue-50)"
              >
                <td className="border-t border-(--grey-100) px-4.5 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar color={row.color} initials={`${row.first.charAt(0)}${row.last.charAt(0)}`} />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[13.5px] font-bold">{row.first} {row.last}</span>
                        {row.invited && (
                          <span className="rounded-full px-2 py-0.5 text-[10.5px] font-extrabold" style={{ background: "#D6F0FB", color: "#1374A2" }}>
                            Invited
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-(--grey-500)">{row.personalEmail}</div>
                    </div>
                  </div>
                </td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.title}</td>
                <td className="border-t border-(--grey-100) px-4.5 py-3 text-[13.5px] text-(--ink-soft)">{row.wtype}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <EmptyState title="No employees match" body="Try a different search, or clear the worker-type filter." />
        )}
        <div className="flex items-center gap-2.5 border-t border-(--grey-100) bg-(--grey-100) px-4.5 py-2.5">
          <span className="text-[12.5px] text-(--grey-500)">
            {list.length === 0 ? "0–0" : `${page * EMP_PAGE_SIZE + 1}–${Math.min(list.length, page * EMP_PAGE_SIZE + EMP_PAGE_SIZE)}`} of {list.length}
          </span>
          <div className="ml-auto flex gap-1.5">
            <button
              type="button"
              onClick={() => empPage(-1)}
              disabled={page <= 0}
              aria-label="Previous page"
              className="h-[30px] w-[30px] cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) text-[13px] text-(--ink-soft) disabled:opacity-40"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => empPage(1)}
              disabled={page >= pages - 1}
              aria-label="Next page"
              className="h-[30px] w-[30px] cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) text-[13px] text-(--ink-soft) disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Add employee wizard */}
      <Modal
        open={w.open}
        onClose={wizClose}
        title="Add employee"
        ariaLabel="Add employee"
        width={520}
        footer={
          <>
            {w.step > 1 && w.step < 4 && (
              <button type="button" onClick={wizBack} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4 py-2 text-[13px] font-bold text-(--ink-soft)">
                Back
              </button>
            )}
            {w.step === 4 ? (
              <Button className="ml-auto" onClick={wizDone}>Done</Button>
            ) : (
              <>
                <button type="button" onClick={wizClose} className="ml-auto cursor-pointer border-none bg-transparent px-3 py-2 text-[13px] font-bold text-(--grey-500)">
                  Cancel
                </button>
                <Button onClick={wizNext}>{w.step === 3 ? "Send invite" : "Continue"}</Button>
              </>
            )}
          </>
        }
      >
        <WizardSteps steps={["Basic info", "Employment", "Documents", "Done"]} current={w.step} />

        {w.step === 1 && (
          <div className="flex flex-col gap-4">
            <Field label="First name" error={w.errors.first}>
              <TextInput placeholder="Rosa" value={w.first} onChange={(e) => wizSetField("first", e.target.value)} />
            </Field>
            <Field label="Last name" error={w.errors.last}>
              <TextInput placeholder="Delgado" value={w.last} onChange={(e) => wizSetField("last", e.target.value)} />
            </Field>
            <Field label="Personal email" error={w.errors.email} helper="We'll send the onboarding invite here.">
              <TextInput placeholder="name@example.com" value={w.email} onChange={(e) => wizSetField("email", e.target.value)} />
            </Field>
          </div>
        )}

        {w.step === 2 && (
          <div className="flex flex-col gap-4">
            <Field label="Job title" error={w.errors.title}>
              <TextInput placeholder="Medical Assistant" value={w.title} onChange={(e) => wizSetField("title", e.target.value)} />
            </Field>
            <Field label="Start date" error={w.errors.start}>
              <TextInput type="date" value={w.start} onChange={(e) => wizSetField("start", e.target.value)} />
            </Field>
            <Field label="Worker type">
              <Select value={w.wtype} onChange={(e) => wizSetField("wtype", e.target.value)}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contractor</option>
              </Select>
            </Field>
            <Field label="Compensation type">
              <Select value={w.ctype} onChange={(e) => wizSetField("ctype", e.target.value)}>
                <option>Salary</option>
                <option>Hourly</option>
              </Select>
            </Field>
            {w.ctype === "Salary" && (
              <Field label="Annual salary (USD)" error={w.errors.salary}>
                <TextInput placeholder="52000" value={w.salary} onChange={(e) => wizSetField("salary", e.target.value)} />
              </Field>
            )}
          </div>
        )}

        {w.step === 3 && (
          <div className="flex flex-col gap-4">
            <Field label="Onboarding template">
              <Select value={w.docsTemplate} onChange={(e) => wizSetField("docsTemplate", e.target.value)}>
                {activeTemplates.map((t) => (
                  <option key={t.id}>{t.name}</option>
                ))}
              </Select>
            </Field>
            <div className="rounded-2xl bg-(--blue-50) p-4">
              <div className="mb-2 text-[13px] font-extrabold">Required documents — attached automatically</div>
              <div className="flex flex-col gap-1.5">
                {wizDocs.map((d) => (
                  <div key={d} className="flex items-center gap-2 text-[13px] text-(--ink-soft)">
                    <span className="text-trulu-blue">✓</span> {d}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-xs text-(--grey-500)">
              We&apos;ll ask for these during onboarding, track expiry dates, and send automatic reminders.
            </div>
          </div>
        )}

        {w.step === 4 && (
          <div className="flex flex-col items-center gap-2.5 py-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-extrabold" style={{ background: "#DCF5EE", color: "#0F9578" }}>
              ✓
            </div>
            <div className="text-[17px] font-extrabold">Invite on its way.</div>
            <div className="max-w-sm text-[13.5px] text-(--grey-500)">
              {w.first} will get an email at <strong>{w.email}</strong> with steps to set up their account and upload onboarding documents.
            </div>
          </div>
        )}
      </Modal>

      {/* Pending invites */}
      <Modal open={state.invitesOpen} onClose={closeInvites} title="Pending invites" ariaLabel="Pending invites">
        <div className="flex flex-col gap-3">
          {state.invites.length === 0 && <div className="text-[13px] text-(--grey-500)">No pending invites.</div>}
          {state.invites.map((inv) => (
            <div key={inv.id} className="flex flex-wrap items-center gap-3 border-b border-(--grey-100) pb-3 last:border-b-0 last:pb-0">
              <div>
                <div className="text-[13.5px] font-bold">
                  {inv.name} <span className="font-normal text-(--grey-500)">· {inv.title}</span>
                </div>
                <div className="text-xs text-(--grey-500)">{inv.email} · Sent {inv.sent}</div>
              </div>
              <div className="ml-auto flex gap-2">
                <button type="button" onClick={() => resendInvite(inv.id)} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
                  Resend
                </button>
                <button type="button" onClick={() => revokeInvite(inv.id)} className="cursor-pointer rounded-full border border-coral bg-(--surface) px-3 py-1.5 text-xs font-bold text-[#D5493C] hover:bg-[#FFE7E4]">
                  Revoke
                </button>
              </div>
            </div>
          ))}
          <div className="pt-1 text-xs text-(--grey-500)">
            Invites expire after 14 days. Onboarding documents attach automatically when accepted.
          </div>
        </div>
      </Modal>
    </div>
  );
}
