import type { AppState, Employee, TimeOffRequest } from "./types";
import { DOC_COLORS, HOLIDAYS, NUDGES, ORG_NAME } from "./mockData";
import { DOWS, MONTHNAMES, fmtD, fmtRange, fullName, initials, pill } from "./format";

export function emp(state: AppState, id: string): Employee {
  return (
    state.employees.find((e) => e.id === id) ?? {
      id, first: "?", last: "?", title: "", dept: "", wtype: "Full-time",
      workEmail: "", personalEmail: "", phone: "", manager: null, start: "",
      country: "", ctype: "Salary", salary: 0, rate: "", admin: false, me: false,
      birthday: "", pin: "", color: "var(--grey-400)", home: "",
    }
  );
}

export function filteredEmployees(state: AppState): Employee[] {
  const { q, wt, sortKey, sortDir } = state.emp;
  let list = state.employees;
  if (q.trim()) {
    const needle = q.trim().toLowerCase();
    list = list.filter((e) => `${e.first} ${e.last} ${e.title}`.toLowerCase().includes(needle));
  }
  if (wt !== "all") list = list.filter((e) => e.wtype === wt);
  list = [...list].sort((a, b) => {
    let av: string, bv: string;
    if (sortKey === "name") { av = fullName(a); bv = fullName(b); }
    else if (sortKey === "title") { av = a.title; bv = b.title; }
    else { av = a.wtype; bv = b.wtype; }
    return av.localeCompare(bv) * sortDir;
  });
  return list;
}

export const EMP_PAGE_SIZE = 6;

export function reqRow(state: AppState, r: TimeOffRequest) {
  const e = emp(state, r.emp);
  const p = pill(r.status);
  const bal = state.balances[r.emp]?.[r.policy];
  return {
    id: r.id,
    name: fullName(e),
    initials: initials(e),
    color: e.color,
    policy: r.policy,
    range: fmtRange(r.from, r.to),
    note: r.note || "—",
    hours: `${r.hours} h`,
    balance: bal != null ? `${bal} h` : "Unlimited",
    status: r.status,
    pillBg: p.bg,
    pillFg: p.fg,
    canAct: r.status === "Pending",
    done: r.status !== "Pending",
    checked: !!state.selReq[r.id],
    raw: r,
  };
}

export function homeGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function homeTodayLong(): string {
  return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

export function activeNudges(state: AppState) {
  return NUDGES.filter((n) => !state.nudgesDismissed[n.id]);
}

export function homeTasks(state: AppState) {
  const tasks: { label: string; route: string; cta: string; color: string }[] = [];
  const pendingCount = state.requests.filter((r) => r.status === "Pending").length;
  if (pendingCount) tasks.push({ label: `${pendingCount} time off request${pendingCount === 1 ? "" : "s"} to review`, route: "/time-off/requests", cta: "Review", color: "var(--amber)" });
  const expiredExpiring = state.docs.filter((d) => d.status === "Expired" || d.status === "Expiring").length;
  if (expiredExpiring) tasks.push({ label: `${expiredExpiring} credential${expiredExpiring === 1 ? "" : "s"} expired or expiring soon`, route: "/people/documents", cta: "Open", color: "var(--coral)" });
  const pendingDocs = state.docs.filter((d) => d.status === "Pending").length;
  if (pendingDocs) tasks.push({ label: `${pendingDocs} onboarding document${pendingDocs === 1 ? "" : "s"} awaiting upload`, route: "/people/documents", cta: "View", color: "var(--trulu-blue)" });
  if (state.invites.length) tasks.push({ label: `${state.invites.length} invite${state.invites.length === 1 ? "" : "s"} pending acceptance`, route: "/people/employees", cta: "View", color: "var(--purple)" });
  return tasks;
}

export function upcomingOff(state: AppState) {
  const today = new Date().toISOString().slice(0, 10);
  return state.requests
    .filter((r) => (r.status === "Approved" || r.status === "Pending") && r.to >= today)
    .sort((a, b) => a.from.localeCompare(b.from))
    .slice(0, 4)
    .map((r) => {
      const e = emp(state, r.emp);
      const p = pill(r.status);
      return { name: fullName(e), initials: initials(e), color: e.color, range: fmtRange(r.from, r.to), status: r.status, pillBg: p.bg, pillFg: p.fg };
    });
}

export function celebrations(state: AppState) {
  const now = new Date();
  const out: { name: string; label: string; diff: number; color: string; initials: string; dateLabel: string }[] = [];
  const nextOccurrence = (iso: string) => {
    const [, m, d] = iso.split("-").map(Number);
    let year = now.getFullYear();
    let date = new Date(year, m - 1, d);
    if (date < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
      year += 1;
      date = new Date(year, m - 1, d);
    }
    const diff = Math.round((date.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000);
    return { date, diff, year };
  };
  state.employees.forEach((e) => {
    if (e.birthday) {
      const { date, diff } = nextOccurrence(e.birthday);
      if (diff <= 60) out.push({ name: fullName(e), label: "Birthday", diff, color: e.color, initials: initials(e), dateLabel: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) });
    }
    if (e.start) {
      const { date, diff, year } = nextOccurrence(e.start);
      const startYear = Number(e.start.split("-")[0]);
      const yrs = year - startYear;
      if (diff <= 60 && yrs > 0) out.push({ name: fullName(e), label: `${yrs} year${yrs === 1 ? "" : "s"} at ${ORG_NAME}`, diff, color: e.color, initials: initials(e), dateLabel: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) });
    }
  });
  return out.sort((a, b) => a.diff - b.diff).slice(0, 4);
}

export const DOC_ORDER: Record<string, number> = { Expired: 0, Expiring: 1, Pending: 2, Deferred: 3, Uploaded: 4, Waived: 5 };
export const DOC_STATUSES = ["Expired", "Expiring", "Pending", "Deferred", "Uploaded", "Waived"] as const;

export function docStats(state: AppState) {
  const counts: Record<string, number> = {};
  DOC_STATUSES.forEach((s) => (counts[s] = 0));
  state.docs.forEach((d) => (counts[d.status] = (counts[d.status] ?? 0) + 1));
  return DOC_STATUSES.map((s) => ({
    key: s,
    label: s,
    count: counts[s],
    color: DOC_COLORS[s],
    active: state.docTab === s,
  }));
}

export function filteredDocRows(state: AppState) {
  let list = state.docs;
  if (state.docTab !== "all") list = list.filter((d) => d.status === state.docTab);
  if (state.docTpl !== "all") list = list.filter((d) => d.tpl === state.docTpl);
  if (state.docQ.trim()) {
    const needle = state.docQ.trim().toLowerCase();
    list = list.filter((d) => {
      const e = emp(state, d.emp);
      return `${fullName(e)} ${d.tpl}`.toLowerCase().includes(needle);
    });
  }
  list = [...list].sort((a, b) => DOC_ORDER[a.status] - DOC_ORDER[b.status]);
  return list.map((d) => {
    const e = emp(state, d.emp);
    const p = pill(d.status);
    const expiryLabel = !d.expiry ? "—" : d.status === "Expired" ? `Expired ${fmtD(d.expiry)}` : `Expires ${fmtD(d.expiry)}`;
    const expiryColor = d.status === "Expired" ? "var(--coral)" : d.status === "Expiring" ? "var(--amber)" : "var(--grey-500)";
    return {
      id: d.id, empName: fullName(e), initials: initials(e), color: e.color, tpl: d.tpl,
      status: d.status, pillBg: p.bg, pillFg: p.fg, expiryLabel, expiryColor,
      showRemind: d.status === "Expired" || d.status === "Expiring" || d.status === "Pending",
    };
  });
}

export function docTabCounts(state: AppState) {
  return [
    { key: "all", label: "All", count: state.docs.length },
    ...DOC_STATUSES.map((s) => ({ key: s, label: s, count: state.docs.filter((d) => d.status === s).length })),
  ];
}

export function payrollRow(r: { start: string; end: string; pay: string; status: string; emps: number; total: string; id: string }) {
  const p = pill(r.status);
  return { id: r.id, period: fmtRange(r.start, r.end), pay: fmtD(r.pay), status: r.status, pillBg: p.bg, pillFg: p.fg, emps: `${r.emps} employee${r.emps === 1 ? "" : "s"}`, total: r.total };
}

export const REQ_TABS = [
  { key: "Pending", label: "To review" },
  { key: "Approved", label: "Approved" },
  { key: "Declined", label: "Declined" },
  { key: "Cancelled", label: "Cancelled" },
  { key: "all", label: "All" },
];

export function reqTabCounts(state: AppState) {
  return REQ_TABS.map((t) => ({
    key: t.key,
    label: t.label,
    count: t.key === "all" ? state.requests.length : state.requests.filter((r) => r.status === t.key).length,
  }));
}

export function filteredRequestRows(state: AppState) {
  let list = state.requests;
  if (state.reqTab !== "all") list = list.filter((r) => r.status === state.reqTab);
  list = [...list].sort((a, b) => a.from.localeCompare(b.from));
  return list.map((r) => reqRow(state, r));
}

export function calendarGrid(state: AppState) {
  const { y, m } = state.cal;
  const firstOfMonth = new Date(y, m, 1);
  const lead = firstOfMonth.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const todayIso = new Date().toISOString().slice(0, 10);

  const cells: {
    d: number; today: boolean; dim: boolean; numColor: string; bg: string;
    items: { label: string; bg: string; fg: string }[]; more: string;
  }[] = [];

  for (let i = 0; i < lead; i++) {
    cells.push({ d: prevDays - lead + 1 + i, today: false, dim: true, numColor: "var(--grey-300)", bg: "var(--grey-100)", items: [], more: "" });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const mm = String(m + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    const iso = `${y}-${mm}-${dd}`;
    const items: { label: string; bg: string; fg: string }[] = [];
    const holiday = HOLIDAYS[iso];
    if (holiday) items.push({ label: holiday, bg: "var(--blue-100)", fg: "var(--blue-700)" });
    state.requests
      .filter((r) => r.status === "Approved" || r.status === "Pending")
      .forEach((r) => {
        const date = new Date(`${iso}T00:00`);
        if (date >= new Date(`${r.from}T00:00`) && date <= new Date(`${r.to}T00:00`)) {
          const e = emp(state, r.emp);
          items.push({
            label: `${e.first} ${e.last.charAt(0)}.`,
            bg: r.status === "Approved" ? "#DCF5EE" : "#FFF1D6",
            fg: r.status === "Approved" ? "#0F9578" : "#A96F00",
          });
        }
      });
    cells.push({
      d, today: iso === todayIso, dim: false, numColor: "var(--ink)", bg: "var(--surface)",
      items: items.slice(0, 3), more: items.length > 3 ? `+${items.length - 3} more` : "",
    });
  }

  const remainder = (7 - (cells.length % 7)) % 7;
  for (let i = 0; i < remainder; i++) {
    cells.push({ d: i + 1, today: false, dim: true, numColor: "var(--grey-300)", bg: "var(--grey-100)", items: [], more: "" });
  }

  return { cells, dows: DOWS, title: `${MONTHNAMES[m]} ${y}` };
}

export function myBalances(state: AppState, meId: string) {
  const colors = ["var(--trulu-blue)", "var(--green)", "var(--purple)", "var(--pink)"];
  return state.policies
    .filter((p) => p.status === "Active")
    .map((p, i) => {
      const bal = state.balances[meId]?.[p.name];
      return {
        name: p.name,
        val: p.allowance === "Unlimited" ? "Unlimited" : bal != null ? `${bal} h` : "0 h",
        sub: p.allowance === "Unlimited" ? "No cap" : `of ${p.allowance}`,
        color: colors[i % 4],
      };
    });
}

export function profileBalances(state: AppState, empId: string) {
  return state.policies
    .filter((p) => p.status === "Active")
    .map((p) => {
      const bal = state.balances[empId]?.[p.name];
      return {
        name: p.name,
        val: p.allowance === "Unlimited" ? "Unlimited" : bal != null ? `${bal} h` : "—",
        sub: p.allowance === "Unlimited" ? "No cap" : `of ${p.allowance}`,
      };
    });
}

export function paystubs(state: AppState, e: Employee) {
  return state.runs
    .filter((r) => r.status === "Paid")
    .map((r) => ({
      period: fmtRange(r.start, r.end),
      pay: fmtD(r.pay),
      amount: e.ctype === "Salary" ? `$${Math.round(e.salary / 24).toLocaleString()}` : "—",
    }));
}

export function nextPayInfo(state: AppState) {
  const upcoming = state.runs.filter((r) => r.status !== "Paid").sort((a, b) => a.pay.localeCompare(b.pay));
  if (!upcoming.length) return { nextPay: "—", nextPayRel: "No run scheduled" };
  const run = upcoming[0];
  const days = Math.round((new Date(`${run.pay}T00:00`).getTime() - new Date(new Date().toDateString()).getTime()) / 86400000);
  const rel = days < 0 ? "Processing" : days === 0 ? "Today" : days === 1 ? "Tomorrow" : `in ${days} days`;
  return { nextPay: fmtD(run.pay).replace(/, \d{4}$/, ""), nextPayRel: rel };
}

export function attendanceLive(state: AppState) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const todays = state.punches[todayIso] ?? [];
  const lastByEmp = new Map<string, "Clock in" | "Clock out">();
  todays.forEach((p) => lastByEmp.set(p.emp, p.type));
  const inNow = [...lastByEmp.entries()].filter(([, t]) => t === "Clock in").map(([id]) => id);
  const names = inNow.map((id) => fullName(emp(state, id)));
  return { clockedIn: inNow.length, clockedNames: names.length ? names.join(", ") : "Nobody is clocked in" };
}

export function punchRowsFor(state: AppState) {
  const list = state.punches[state.attDate] ?? [];
  return list.map((p, i) => {
    const e = emp(state, p.emp);
    const isIn = p.type === "Clock in";
    return {
      k: i, name: fullName(e), initials: initials(e), color: e.color,
      type: p.type, typeBg: isIn ? "#DCF5EE" : "#EEF1F5", typeFg: isIn ? "#0F9578" : "#6B7280",
      time: p.time, kiosk: p.kiosk,
    };
  });
}

export function myDocsFor(state: AppState, empId: string) {
  return state.docs
    .filter((d) => d.emp === empId)
    .map((d) => {
      const p = pill(d.status);
      return {
        id: d.id, tpl: d.tpl, status: d.status, pillBg: p.bg, pillFg: p.fg,
        expiryLabel: d.expiry ? `Expires ${fmtD(d.expiry)}` : "No expiry",
        canUpload: d.status === "Pending",
      };
    });
}
