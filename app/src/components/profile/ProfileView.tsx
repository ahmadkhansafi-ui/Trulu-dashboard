"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { ORG_NAME } from "@/lib/mockData";
import { fmtD, fullName, initials, formatComp } from "@/lib/format";
import { homeGreeting, homeTodayLong, myBalances, myDocsFor, nextPayInfo, paystubs, profileBalances, reqRow } from "@/lib/selectors";
import { HeroConfetti } from "@/components/HeroConfetti";
import { Avatar, FieldView } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { StatusPill } from "@/components/ui/StatusPill";
import Link from "next/link";

const TABS: { key: "work" | "pay" | "personal" | "timeoff"; label: string }[] = [
  { key: "work", label: "Work" },
  { key: "pay", label: "Pay" },
  { key: "personal", label: "Personal" },
  { key: "timeoff", label: "Time off" },
];

export function ProfileView({ paramId }: { paramId?: string }) {
  const { state, me, isAdmin, setPTab, toggleAdmin, startEditEmail, onEmailDraft, saveEmail, cancelEditEmail, openMyRecord } = useApp();
  const router = useRouter();

  const meProfileView = paramId === undefined;
  const emp = meProfileView ? me : state.employees.find((e) => e.id === paramId) ?? me;
  const showAdminControls = isAdmin && !meProfileView;

  const idx = state.employees.findIndex((e) => e.id === emp.id);
  const manager = emp.manager ? state.employees.find((e) => e.id === emp.manager) : undefined;
  const reports = state.employees.filter((e) => e.manager === emp.id).map((e) => fullName(e)).join(", ") || "None";

  const tab = state.profileTab;

  const goRelative = (dir: 1 | -1) => {
    const next = Math.min(state.employees.length - 1, Math.max(0, idx + dir));
    router.push(`/people/employees/${state.employees[next].id}`);
  };

  return (
    <div>
      {meProfileView && (
        <div className="mb-4.5">
          <div className="relative flex flex-wrap items-center gap-4.5 overflow-hidden rounded-[24px] p-6" style={{ background: "var(--grad-brand)", boxShadow: "var(--shadow-md)" }}>
            <HeroConfetti />
            <div className="relative flex h-[60px] w-[60px] flex-none items-center justify-center rounded-full border-2 text-xl font-extrabold text-white" style={{ background: "rgba(255,255,255,.22)", borderColor: "rgba(255,255,255,.5)" }}>
              {initials(emp)}
            </div>
            <div className="relative min-w-0">
              <div className="text-[11.5px] font-extrabold uppercase tracking-[.09em] text-white/80">{homeTodayLong()}</div>
              <h1 className="my-1 font-display text-[28px] font-extrabold tracking-[-0.025em] text-white">{homeGreeting()}, {me.first}.</h1>
              <div className="text-[13.5px] text-white/90">{emp.title} · {ORG_NAME}</div>
            </div>
          </div>

          <MeOverview />

          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <button type="button" onClick={openMyRecord} className="inline-flex cursor-pointer items-center gap-2 rounded-full border-none bg-trulu-blue px-4.5 py-2.5 text-[13px] font-bold text-white shadow-[var(--shadow-sm)] hover:brightness-[1.06]">
              <span className="text-[15px] leading-none">＋</span>Request time off
            </button>
            <Link href="/me/documents" className="inline-flex items-center gap-2 rounded-full border border-(--border-strong) bg-(--surface) px-4.5 py-2.5 text-[13px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
              Upload a document
            </Link>
            <Link href="/me/pin" className="inline-flex items-center gap-2 rounded-full border border-(--border-strong) bg-(--surface) px-4.5 py-2.5 text-[13px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
              View kiosk PIN
            </Link>
          </div>

          <div className="ml-0.5 mt-5.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">My details</div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5.5 shadow-[var(--shadow-sm)]">
        <Avatar color={emp.color} initials={initials(emp)} size={56} />
        <div className="min-w-0">
          <div className="font-display text-[21px] font-extrabold tracking-[-0.015em]">{fullName(emp)}</div>
          <div className="mt-0.5 text-[13.5px] text-(--grey-500)">{emp.title} · {emp.dept}</div>
        </div>
        {showAdminControls && (
          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleAdmin(emp.id)}
              className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4 py-2 text-[12.5px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue"
            >
              {emp.admin ? "Revoke admin access" : "Grant admin access"}
            </button>
            <span className="text-[12.5px] text-(--grey-500)">{idx + 1} of {state.employees.length}</span>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => goRelative(-1)} disabled={idx <= 0} aria-label="Previous employee" className="h-[30px] w-[30px] cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) text-[13px] text-(--ink-soft) disabled:opacity-40">‹</button>
              <button type="button" onClick={() => goRelative(1)} disabled={idx >= state.employees.length - 1} aria-label="Next employee" className="h-[30px] w-[30px] cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) text-[13px] text-(--ink-soft) disabled:opacity-40">›</button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4.5 grid grid-cols-[180px_minmax(0,1fr)] items-start gap-4.5 max-md:grid-cols-1">
        <div className="flex flex-col gap-0.5 rounded-[18px] border border-(--border-subtle) bg-(--surface) p-2 shadow-[var(--shadow-sm)] max-md:flex-row max-md:overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setPTab(t.key)}
              className="cursor-pointer whitespace-nowrap rounded-[10px] px-3 py-2.5 text-left text-[13.5px] hover:bg-(--grey-100)"
              style={{ fontWeight: tab === t.key ? 700 : 500, color: tab === t.key ? "var(--trulu-blue)" : "var(--ink-soft)", background: tab === t.key ? "var(--blue-50)" : "transparent" }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {tab === "work" && (
            <>
              <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
                <div className="mb-4 text-[15px] font-extrabold">Role</div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4.5">
                  <FieldView label="Job title" value={emp.title} />
                  <FieldView label="Department" value={emp.dept} />
                  <FieldView
                    label="Work email"
                    value={
                      state.editEmail ? (
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          <TextInput value={state.emailDraft} onChange={(e) => onEmailDraft(e.target.value)} className="min-w-[150px] flex-1" />
                          <Button size="sm" onClick={() => saveEmail(emp.id)}>Save</Button>
                          <button type="button" onClick={cancelEditEmail} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3 text-xs font-bold text-(--grey-500)">Cancel</button>
                        </div>
                      ) : (
                        <span className="flex items-center gap-2">
                          {emp.workEmail}
                          {isAdmin && (
                            <button type="button" onClick={startEditEmail} className="cursor-pointer border-none bg-transparent p-0 text-xs font-bold text-trulu-blue">Edit</button>
                          )}
                        </span>
                      )
                    }
                  />
                  <FieldView label="Manager" value={manager ? fullName(manager) : "—"} />
                  <FieldView label="Direct reports" value={reports} />
                </div>
              </div>
              <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
                <div className="mb-4 text-[15px] font-extrabold">Work</div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4.5">
                  <FieldView label="Worker type" value={emp.wtype} />
                  <FieldView label="Country" value={emp.country} />
                  <FieldView label="Start date" value={fmtD(emp.start)} />
                  <FieldView label="Work address" value="410 Harbor Ave, Suite 200, Seattle, WA 98121" />
                </div>
              </div>
            </>
          )}

          {tab === "pay" && (
            <>
              <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
                <div className="mb-4 text-[15px] font-extrabold">Compensation</div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4.5">
                  <FieldView label="Compensation type" value={emp.ctype} />
                  <FieldView label="Amount" value={formatComp(emp)} />
                  <FieldView label="Pay schedule" value="Semi-monthly" />
                </div>
              </div>
              <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
                <div className="mb-2 text-[15px] font-extrabold">Recent paystubs</div>
                {paystubs(state, emp).map((ps, i) => (
                  <div key={i} className="flex items-center gap-3 border-t border-(--grey-100) py-2.5 text-[13.5px] first:border-t-0">
                    <span className="font-bold">{ps.period}</span>
                    <span className="text-(--grey-500)">Paid {ps.pay}</span>
                    <span className="ml-auto font-extrabold">{ps.amount}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "personal" && (
            <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
              <div className="mb-4 text-[15px] font-extrabold">Personal</div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4.5">
                <FieldView label="Personal email" value={emp.personalEmail} />
                <FieldView label="Phone" value={emp.phone} />
                <FieldView label="Date of birth" value={fmtD(emp.birthday)} />
                <FieldView label="Home address" value={emp.home} />
              </div>
            </div>
          )}

          {tab === "timeoff" && (
            <>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3">
                {profileBalances(state, emp.id).map((b) => (
                  <div key={b.name} className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-4 shadow-[var(--shadow-sm)]">
                    <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">{b.name}</div>
                    <div className="mt-1.5 font-display text-[22px] font-extrabold">{b.val}</div>
                    <div className="text-xs text-(--grey-500)">{b.sub}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
                <div className="mb-2 text-[15px] font-extrabold">Requests</div>
                {state.requests.filter((r) => r.emp === emp.id).length === 0 && (
                  <div className="py-3 text-[13px] text-(--grey-500)">No time off requested yet.</div>
                )}
                {state.requests.filter((r) => r.emp === emp.id).map((r) => {
                  const row = reqRow(state, r);
                  return (
                    <div key={r.id} className="flex flex-wrap items-center gap-3 border-t border-(--grey-100) py-2.5 text-[13.5px] first:border-t-0">
                      <span className="min-w-[90px] font-bold">{row.policy}</span>
                      <span className="text-(--grey-500)">{row.range}</span>
                      <span className="text-(--grey-500)">{row.hours}</span>
                      <span className="ml-auto"><StatusPill label={row.status} bg={row.pillBg} fg={row.pillFg} /></span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function MeOverview() {
  const { state, me } = useApp();
  const badDocs = myDocsFor(state, me.id).filter((d) => d.status === "Pending" || d.status === "Expiring" || d.status === "Expired");
  const totalDocs = myDocsFor(state, me.id).length;
  const bal = myBalances(state, me.id);
  const vacation = bal.find((b) => b.name === "Vacation")?.val ?? "—";
  const sick = bal.find((b) => b.name === "Sick leave")?.val ?? "—";
  const { nextPay, nextPayRel } = nextPayInfo(state);
  const docsAllSet = badDocs.length === 0;

  return (
    <div className="mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
      <div className="rounded-2xl border border-(--border-subtle) bg-(--surface) p-4 shadow-[var(--shadow-sm)]">
        <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-trulu-blue" /><span className="text-[10.5px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">Vacation</span></div>
        <div className="mt-1.5 font-display text-2xl font-extrabold">{vacation}</div>
        <div className="text-xs text-(--grey-500)">hours available</div>
      </div>
      <div className="rounded-2xl border border-(--border-subtle) bg-(--surface) p-4 shadow-[var(--shadow-sm)]">
        <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green" /><span className="text-[10.5px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">Sick leave</span></div>
        <div className="mt-1.5 font-display text-2xl font-extrabold">{sick}</div>
        <div className="text-xs text-(--grey-500)">hours available</div>
      </div>
      <div className="rounded-2xl border border-(--border-subtle) bg-(--surface) p-4 shadow-[var(--shadow-sm)]">
        <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber" /><span className="text-[10.5px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">Next payday</span></div>
        <div className="mt-1.5 font-display text-2xl font-extrabold">{nextPay}</div>
        <div className="text-xs text-(--grey-500)">{nextPayRel}</div>
      </div>
      <Link href="/me/documents" className="rounded-2xl border border-(--border-subtle) bg-(--surface) p-4 shadow-[var(--shadow-sm)] transition-transform hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
        <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: docsAllSet ? "var(--green)" : "var(--coral)" }} /><span className="text-[10.5px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">Documents</span></div>
        <div className="mt-1.5 font-display text-2xl font-extrabold">{docsAllSet ? "All set" : badDocs.length}</div>
        <div className="text-xs text-(--grey-500)">{docsAllSet ? `${totalDocs} on file` : "need your attention"}</div>
      </Link>
    </div>
  );
}
