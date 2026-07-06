"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type {
  AppState,
  Employee,
  Theme,
  RequestStatus,
  ToastTone,
} from "./types";
import {
  initialEmployees,
  initialBalances,
  initialDocs,
  initialRuns,
  initialRequests,
  initialPolicies,
  initialPunches,
  initialKiosks,
  initialTemplates,
  initialInvites,
} from "./mockData";
import { genCode, genPin, isValidEmail, todayISO, toneColor, weekdayHours } from "./format";

const initialState: AppState = {
  theme: "light",
  role: "admin",
  profileId: "e2",
  profileTab: "work",
  editEmail: false,
  emailDraft: "",
  toasts: [],
  nudgesDismissed: {},

  emp: { q: "", wt: "all", sortKey: "name", sortDir: 1, page: 0 },
  wiz: {
    open: false, step: 1, first: "", last: "", email: "", title: "",
    start: "2026-07-20", wtype: "Full-time", ctype: "Salary", salary: "",
    docsTemplate: "Clinical staff", errors: {},
  },

  invitesOpen: false,
  invites: initialInvites,

  employees: initialEmployees,
  balances: initialBalances,

  docs: initialDocs,
  docTab: "all",
  docTpl: "all",
  docQ: "",

  runs: initialRuns,
  pr: { open: false, start: "2026-07-16", end: "2026-07-31", payDate: "2026-08-05", errors: {} },

  requests: initialRequests,
  reqTab: "Pending",
  selReq: {},
  rec: {
    open: false, mine: false, emp: "", policy: "Vacation", from: "", to: "",
    hours: "", note: "", hoursTouched: false, errors: {},
  },

  cal: { y: 2026, m: 6 },
  policies: initialPolicies,
  pol: {
    open: false, step: 1, name: "", type: "Vacation", desc: "", limited: "limited",
    paid: true, accrual: "Lump sum on Jan 1", hours: "80", carry: "all", carryMax: "40",
    maxBal: "", autoEnroll: true, active: true, enrolled: {}, errors: {},
  },

  punches: initialPunches,
  attDate: "2026-07-03",
  kiosks: initialKiosks,
  km: { open: false, name: "", code: "" },
  pinReveal: false,

  sec: { twofa: false },
  templates: initialTemplates,
};

interface Ctx {
  state: AppState;
  set: React.Dispatch<React.SetStateAction<AppState>>;
  me: Employee;
  isAdmin: boolean;
  toast: (msg: string, tone?: ToastTone) => void;

  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
  toggleRole: () => void;

  onEmpQ: (v: string) => void;
  onEmpWT: (v: string) => void;
  onEmpSort: (key: "name" | "title" | "wtype") => void;
  empPage: (dir: 1 | -1) => void;

  openAddEmp: () => void;
  wizClose: () => void;
  wizBack: () => void;
  wizSetField: (field: string, value: string) => void;
  wizNext: () => void;
  wizDone: () => void;

  openInvites: () => void;
  closeInvites: () => void;
  resendInvite: (id: string) => void;
  revokeInvite: (id: string) => void;

  pNav: (dir: 1 | -1) => void;
  setPTab: (tab: AppState["profileTab"]) => void;
  toggleAdmin: (id: string) => void;
  startEditEmail: () => void;
  onEmailDraft: (v: string) => void;
  saveEmail: (id: string) => void;
  cancelEditEmail: () => void;

  setDocTab: (tab: string) => void;
  onDocTpl: (v: string) => void;
  onDocQ: (v: string) => void;
  uploadDoc: (id: string) => void;
  remindDoc: (id: string) => void;

  openRun: () => void;
  closeRun: () => void;
  prSetField: (field: string, value: string) => void;
  createRun: () => void;
  reviewRun: () => void;

  setReqTab: (tab: string) => void;
  toggleReq: (id: string) => void;
  toggleReqAll: () => void;
  bulkApprove: () => void;
  bulkDecline: () => void;
  reqAct: (id: string, action: "approve" | "decline" | "cancel") => void;
  openRecord: () => void;
  openMyRecord: () => void;
  closeRecord: () => void;
  recSetField: (field: string, value: string) => void;
  saveRecord: () => void;

  calPrev: () => void;
  calNext: () => void;
  calToday: () => void;

  openPol: () => void;
  polClose: () => void;
  polBack: () => void;
  polSetField: (field: string, value: string) => void;
  polChoose: (val: "limited" | "unlimited") => void;
  polCarry: (val: "all" | "some" | "lose") => void;
  polToggle: (field: "paid" | "autoEnroll" | "active") => void;
  polToggleEmp: (id: string) => void;
  polNext: () => void;

  onAttDate: (v: string) => void;
  openKm: () => void;
  closeKm: () => void;
  kmSetName: (v: string) => void;
  genKiosk: () => void;
  saveKiosk: () => void;
  deactivateKiosk: (id: string) => void;
  togglePin: () => void;
  regenPin: () => void;

  toggle2fa: () => void;
  changePw: () => void;
  connectAcct: () => void;
  onMemberRole: (id: string, role: "Admin" | "Member") => void;
  leaveOrg: () => void;
  deleteOrg: () => void;
  archiveTpl: (id: string) => void;
  newTpl: () => void;
  saveOrgProfile: () => void;
  syncCal: () => void;
  createOrg: () => void;
  signOut: () => void;
  dismissNudge: (id: string) => void;
}

const AppContext = createContext<Ctx | null>(null);

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("trulu-theme");
  return saved === "dark" || saved === "light" ? saved : "light";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, set] = useState<AppState>(() => ({ ...initialState, theme: getInitialTheme() }));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  const me = useMemo(() => state.employees.find((e) => e.me) ?? state.employees[0], [state.employees]);
  const isAdmin = state.role === "admin";

  const toast = useCallback((msg: string, tone: ToastTone = "success") => {
    const id = `${Date.now()}-${Math.random()}`;
    const color = toneColor(tone);
    set((s) => ({ ...s, toasts: [...s.toasts, { id, msg, color }] }));
    setTimeout(() => {
      set((s) => ({ ...s, toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 3800);
  }, []);

  const toggleTheme = useCallback(() => {
    set((s) => {
      const next: Theme = s.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") window.localStorage.setItem("trulu-theme", next);
      return { ...s, theme: next };
    });
  }, []);

  const setTheme = useCallback((t: Theme) => {
    if (typeof window !== "undefined") window.localStorage.setItem("trulu-theme", t);
    set((s) => ({ ...s, theme: t }));
  }, []);

  const toggleRole = useCallback(() => {
    set((s) => ({ ...s, role: s.role === "admin" ? "employee" : "admin" }));
  }, []);

  // ---- Employees list ----
  const onEmpQ = useCallback((v: string) => set((s) => ({ ...s, emp: { ...s.emp, q: v, page: 0 } })), []);
  const onEmpWT = useCallback((v: string) => set((s) => ({ ...s, emp: { ...s.emp, wt: v, page: 0 } })), []);
  const onEmpSort = useCallback((key: "name" | "title" | "wtype") => {
    set((s) => ({
      ...s,
      emp: {
        ...s.emp,
        sortKey: key,
        sortDir: s.emp.sortKey === key ? (s.emp.sortDir === 1 ? -1 : 1) : 1,
      },
    }));
  }, []);
  const empPage = useCallback((dir: 1 | -1) => {
    set((s) => ({ ...s, emp: { ...s.emp, page: Math.max(0, s.emp.page + dir) } }));
  }, []);

  // ---- Add employee wizard ----
  const openAddEmp = useCallback(() => {
    set((s) => ({
      ...s,
      wiz: {
        open: true, step: 1, first: "", last: "", email: "", title: "",
        start: "2026-07-20", wtype: "Full-time", ctype: "Salary", salary: "",
        docsTemplate: "Clinical staff", errors: {},
      },
    }));
  }, []);
  const wizClose = useCallback(() => set((s) => ({ ...s, wiz: { ...s.wiz, open: false } })), []);
  const wizBack = useCallback(() => {
    set((s) => ({ ...s, wiz: { ...s.wiz, step: Math.max(1, s.wiz.step - 1) as 1 | 2 | 3 | 4, errors: {} } }));
  }, []);
  const wizSetField = useCallback((field: string, value: string) => {
    set((s) => ({ ...s, wiz: { ...s.wiz, [field]: value } as AppState["wiz"] }));
  }, []);

  const finishWiz = useCallback((s: AppState): AppState => {
    const w = s.wiz;
    const id = `e${s.employees.length + 1 + Math.floor(Math.random() * 999)}`;
    const color = ["var(--coral)", "var(--green)", "var(--amber)", "var(--purple)", "var(--pink)", "var(--trulu-cyan)"][
      Math.floor(Math.random() * 6)
    ];
    const newEmp: Employee = {
      id,
      first: w.first,
      last: w.last,
      title: w.title,
      dept: "—",
      wtype: w.wtype,
      workEmail: `${(w.first || "new").toLowerCase()}@bluebirdhealth.com`,
      personalEmail: w.email,
      phone: "—",
      manager: "e1",
      start: w.start,
      country: "United States",
      ctype: w.ctype,
      salary: w.ctype === "Salary" ? Number(w.salary) || 0 : 0,
      rate: w.ctype === "Hourly" ? "TBD" : "",
      admin: false,
      me: false,
      birthday: "",
      pin: genPin(),
      color,
      home: "—",
      invited: true,
    };
    const tpl = s.templates.find((t) => t.name === w.docsTemplate);
    const newDocs = (tpl?.docs ?? []).map((d, i) => ({
      id: `d${Date.now()}${i}`,
      emp: id,
      tpl: d,
      status: "Pending" as const,
      expiry: "",
    }));
    return {
      ...s,
      employees: [...s.employees, newEmp],
      docs: [...s.docs, ...newDocs],
      invites: [...s.invites, { id: `i${Date.now()}`, name: `${w.first} ${w.last}`, email: w.email, title: w.title, sent: "Today" }],
      balances: { ...s.balances, [id]: { Vacation: 0, "Sick leave": 0 } },
      wiz: { ...w, step: 4 },
    };
  }, []);

  const wizNext = useCallback(() => {
    set((s) => {
      const w = s.wiz;
      const errors: Record<string, string> = {};
      if (w.step === 1) {
        if (!w.first.trim()) errors.first = "First name is required";
        if (!w.last.trim()) errors.last = "Last name is required";
        if (!w.email.trim()) errors.email = "Personal email is required";
        else if (!isValidEmail(w.email)) errors.email = "Enter a valid email address";
      } else if (w.step === 2) {
        if (!w.title.trim()) errors.title = "Job title is required";
        if (!w.start.trim()) errors.start = "Start date is required";
        if (w.ctype === "Salary" && !w.salary.trim()) errors.salary = "Annual salary is required";
      }
      if (Object.keys(errors).length) return { ...s, wiz: { ...w, errors } };
      if (w.step === 3) return finishWiz(s);
      return { ...s, wiz: { ...w, step: (w.step + 1) as 1 | 2 | 3 | 4, errors: {} } };
    });
  }, [finishWiz]);

  const wizDone = useCallback(() => {
    set((s) => ({ ...s, wiz: { ...s.wiz, open: false } }));
    toast(`Invite sent to ${state.wiz.email}`);
  }, [toast, state.wiz.email]);

  // ---- Invites ----
  const openInvites = useCallback(() => set((s) => ({ ...s, invitesOpen: true })), []);
  const closeInvites = useCallback(() => set((s) => ({ ...s, invitesOpen: false })), []);
  const resendInvite = useCallback((id: string) => {
    const inv = state.invites.find((i) => i.id === id);
    toast(`Invite re-sent to ${inv?.email ?? ""}`);
  }, [state.invites, toast]);
  const revokeInvite = useCallback((id: string) => {
    set((s) => ({ ...s, invites: s.invites.filter((i) => i.id !== id) }));
    toast("Invite revoked", "warn");
  }, [toast]);

  // ---- Profile ----
  const pNav = useCallback((dir: 1 | -1) => {
    set((s) => {
      const idx = s.employees.findIndex((e) => e.id === s.profileId);
      const next = Math.min(s.employees.length - 1, Math.max(0, idx + dir));
      return { ...s, profileId: s.employees[next].id, editEmail: false };
    });
  }, []);
  const setPTab = useCallback((tab: AppState["profileTab"]) => set((s) => ({ ...s, profileTab: tab })), []);
  const toggleAdmin = useCallback((id: string) => {
    set((s) => {
      const emps = s.employees.map((e) => (e.id === id ? { ...e, admin: !e.admin } : e));
      const target = emps.find((e) => e.id === id)!;
      setTimeout(() => toast(target.admin ? `Admin access granted to ${target.first}` : `Admin access revoked for ${target.first}`, target.admin ? "success" : "warn"), 0);
      return { ...s, employees: emps };
    });
  }, [toast]);
  const startEditEmail = useCallback(() => {
    set((s) => {
      const e = s.employees.find((x) => x.id === s.profileId);
      return { ...s, editEmail: true, emailDraft: e?.workEmail ?? "" };
    });
  }, []);
  const onEmailDraft = useCallback((v: string) => set((s) => ({ ...s, emailDraft: v })), []);
  const saveEmail = useCallback((id: string) => {
    set((s) => {
      if (!isValidEmail(s.emailDraft)) {
        setTimeout(() => toast("Enter a valid email address", "danger"), 0);
        return s;
      }
      setTimeout(() => toast("Work email updated"), 0);
      return {
        ...s,
        editEmail: false,
        employees: s.employees.map((e) => (e.id === id ? { ...e, workEmail: s.emailDraft } : e)),
      };
    });
  }, [toast]);
  const cancelEditEmail = useCallback(() => set((s) => ({ ...s, editEmail: false })), []);

  // ---- Documents ----
  const setDocTab = useCallback((tab: string) => set((s) => ({ ...s, docTab: tab })), []);
  const onDocTpl = useCallback((v: string) => set((s) => ({ ...s, docTpl: v })), []);
  const onDocQ = useCallback((v: string) => set((s) => ({ ...s, docQ: v })), []);
  const uploadDoc = useCallback((id: string) => {
    set((s) => ({ ...s, docs: s.docs.map((d) => (d.id === id ? { ...d, status: "Uploaded" } : d)) }));
    toast("Document uploaded");
  }, [toast]);
  const remindDoc = useCallback((id: string) => {
    const doc = state.docs.find((d) => d.id === id);
    const emp = doc ? state.employees.find((e) => e.id === doc.emp) : null;
    toast(`Reminder sent to ${emp ? `${emp.first} ${emp.last}` : ""}`, "info");
  }, [state.docs, state.employees, toast]);

  // ---- Payroll ----
  const openRun = useCallback(() => set((s) => ({ ...s, pr: { ...s.pr, open: true, errors: {} } })), []);
  const closeRun = useCallback(() => set((s) => ({ ...s, pr: { ...s.pr, open: false } })), []);
  const prSetField = useCallback((field: string, value: string) => set((s) => ({ ...s, pr: { ...s.pr, [field]: value } as AppState["pr"] })), []);
  const createRun = useCallback(() => {
    set((s) => {
      const errors: Record<string, string> = {};
      if (!s.pr.start) errors.start = "Period start is required";
      if (!s.pr.end) errors.end = "Period end is required";
      else if (s.pr.start && s.pr.end < s.pr.start) errors.end = "Period end must be on or after the start";
      if (!s.pr.payDate) errors.payDate = "Pay date is required";
      if (Object.keys(errors).length) return { ...s, pr: { ...s.pr, errors } };
      const run = { id: `p${Date.now()}`, start: s.pr.start, end: s.pr.end, pay: s.pr.payDate, status: "Draft" as const, emps: s.employees.length, total: "—" };
      setTimeout(() => toast(`${s.employees.length} eligible employees added for review`), 0);
      return { ...s, runs: [run, ...s.runs], pr: { ...s.pr, open: false } };
    });
  }, [toast]);
  const reviewRun = useCallback(() => toast("Review flow is stubbed in this prototype — submit from here later", "info"), [toast]);

  // ---- Time off requests ----
  const applyReq = useCallback((s: AppState, ids: string[], status: RequestStatus): AppState => {
    const balances = { ...s.balances };
    const requests = s.requests.map((r) => {
      if (!ids.includes(r.id)) return r;
      if (status === "Approved" && balances[r.emp]?.[r.policy] != null) {
        balances[r.emp] = { ...balances[r.emp], [r.policy]: Math.max(0, balances[r.emp][r.policy] - r.hours) };
      }
      return { ...r, status };
    });
    const selReq = { ...s.selReq };
    ids.forEach((id) => delete selReq[id]);
    return { ...s, requests, balances, selReq };
  }, []);

  const setReqTab = useCallback((tab: string) => set((s) => ({ ...s, reqTab: tab, selReq: {} })), []);
  const toggleReq = useCallback((id: string) => {
    set((s) => {
      const selReq = { ...s.selReq };
      if (selReq[id]) delete selReq[id];
      else selReq[id] = true;
      return { ...s, selReq };
    });
  }, []);
  const toggleReqAll = useCallback(() => {
    set((s) => {
      const pendingIds = s.requests.filter((r) => r.status === "Pending").map((r) => r.id);
      const allSelected = pendingIds.length > 0 && pendingIds.every((id) => s.selReq[id]);
      const selReq: Record<string, boolean> = {};
      if (!allSelected) pendingIds.forEach((id) => (selReq[id] = true));
      return { ...s, selReq };
    });
  }, []);
  const bulkApprove = useCallback(() => {
    set((s) => {
      const ids = Object.keys(s.selReq);
      const next = applyReq(s, ids, "Approved");
      setTimeout(() => toast(`${ids.length} request${ids.length === 1 ? "" : "s"} approved`), 0);
      return next;
    });
  }, [applyReq, toast]);
  const bulkDecline = useCallback(() => {
    set((s) => {
      const ids = Object.keys(s.selReq);
      const next = applyReq(s, ids, "Declined");
      setTimeout(() => toast(`${ids.length} request${ids.length === 1 ? "" : "s"} declined`, "warn"), 0);
      return next;
    });
  }, [applyReq, toast]);
  const reqAct = useCallback((id: string, action: "approve" | "decline" | "cancel") => {
    const status: RequestStatus = action === "approve" ? "Approved" : action === "decline" ? "Declined" : "Cancelled";
    const tone: ToastTone = action === "approve" ? "success" : action === "decline" ? "warn" : "info";
    const msg = action === "approve" ? "Request approved" : action === "decline" ? "Request declined" : "Request cancelled";
    set((s) => applyReq(s, [id], status));
    toast(msg, tone);
  }, [applyReq, toast]);

  const openRecord = useCallback(() => {
    set((s) => ({ ...s, rec: { ...s.rec, open: true, mine: false, emp: "", policy: "Vacation", from: "", to: "", hours: "", note: "", hoursTouched: false, errors: {} } }));
  }, []);
  const openMyRecord = useCallback(() => {
    set((s) => ({ ...s, rec: { ...s.rec, open: true, mine: true, emp: me.id, policy: "Vacation", from: "", to: "", hours: "", note: "", hoursTouched: false, errors: {} } }));
  }, [me.id]);
  const closeRecord = useCallback(() => set((s) => ({ ...s, rec: { ...s.rec, open: false } })), []);
  const recSetField = useCallback((field: string, value: string) => {
    set((s) => {
      const rec = { ...s.rec, [field]: value } as AppState["rec"];
      if ((field === "from" || field === "to") && !s.rec.hoursTouched) {
        rec.hours = String(weekdayHours(rec.from, rec.to) || "");
      }
      if (field === "hours") rec.hoursTouched = true;
      return { ...s, rec };
    });
  }, []);
  const saveRecord = useCallback(() => {
    set((s) => {
      const r = s.rec;
      const errors: Record<string, string> = {};
      if (!r.mine && !r.emp) errors.emp = "Choose an employee";
      if (!r.from) errors.from = "From date is required";
      if (!r.to) errors.to = "To date is required";
      else if (r.from && r.to < r.from) errors.to = "To date must be on or after the from date";
      if (!r.hours || Number(r.hours) <= 0) errors.hours = "Enter hours greater than 0";
      if (Object.keys(errors).length) return { ...s, rec: { ...r, errors } };
      const status: RequestStatus = r.mine ? "Pending" : "Approved";
      const req = { id: `r${Date.now()}`, emp: r.emp, policy: r.policy, from: r.from, to: r.to, note: r.note, hours: Number(r.hours), status };
      let next: AppState = { ...s, requests: [req, ...s.requests], rec: { ...r, open: false } };
      if (status === "Approved" && next.balances[r.emp]?.[r.policy] != null) {
        next = { ...next, balances: { ...next.balances, [r.emp]: { ...next.balances[r.emp], [r.policy]: Math.max(0, next.balances[r.emp][r.policy] - req.hours) } } };
      }
      setTimeout(() => toast(r.mine ? "Request submitted for approval" : "Time off recorded — auto-approved"), 0);
      return next;
    });
  }, [toast]);

  const calPrev = useCallback(() => set((s) => {
    let { y, m } = s.cal;
    m -= 1;
    if (m < 0) { m = 11; y -= 1; }
    return { ...s, cal: { y, m } };
  }), []);
  const calNext = useCallback(() => set((s) => {
    let { y, m } = s.cal;
    m += 1;
    if (m > 11) { m = 0; y += 1; }
    return { ...s, cal: { y, m } };
  }), []);
  const calToday = useCallback(() => set((s) => ({ ...s, cal: { y: 2026, m: 6 } })), []);

  // ---- Policies wizard ----
  const openPol = useCallback(() => {
    set((s) => ({
      ...s,
      pol: {
        open: true, step: 1, name: "", type: "Vacation", desc: "", limited: "limited",
        paid: true, accrual: "Lump sum on Jan 1", hours: "80", carry: "all", carryMax: "40",
        maxBal: "", autoEnroll: true, active: true, enrolled: {}, errors: {},
      },
    }));
  }, []);
  const polClose = useCallback(() => set((s) => ({ ...s, pol: { ...s.pol, open: false } })), []);
  const polBack = useCallback(() => set((s) => ({ ...s, pol: { ...s.pol, step: Math.max(1, s.pol.step - 1) as 1 | 2 | 3, errors: {} } })), []);
  const polSetField = useCallback((field: string, value: string) => set((s) => ({ ...s, pol: { ...s.pol, [field]: value } as AppState["pol"] })), []);
  const polChoose = useCallback((val: "limited" | "unlimited") => set((s) => ({ ...s, pol: { ...s.pol, limited: val } })), []);
  const polCarry = useCallback((val: "all" | "some" | "lose") => set((s) => ({ ...s, pol: { ...s.pol, carry: val } })), []);
  const polToggle = useCallback((field: "paid" | "autoEnroll" | "active") => set((s) => ({ ...s, pol: { ...s.pol, [field]: !s.pol[field] } })), []);
  const polToggleEmp = useCallback((id: string) => set((s) => ({ ...s, pol: { ...s.pol, enrolled: { ...s.pol.enrolled, [id]: !s.pol.enrolled[id] } } })), []);
  const polNext = useCallback(() => {
    set((s) => {
      const p = s.pol;
      const errors: Record<string, string> = {};
      if (p.step === 1) {
        if (!p.name.trim()) errors.name = "Policy name is required";
      } else if (p.step === 2) {
        if (p.limited === "limited" && (!p.hours.trim() || Number(p.hours) <= 0)) errors.hours = "Enter hours per year greater than 0";
      }
      if (Object.keys(errors).length) return { ...s, pol: { ...p, errors } };
      if (p.step === 3) {
        const n = Object.values(p.enrolled).filter(Boolean).length;
        const policy = {
          id: `pl${Date.now()}`,
          name: p.name,
          type: p.type,
          allowance: p.limited === "limited" ? `${p.hours} h / yr` : "Unlimited",
          accrual: p.limited === "limited" ? p.accrual : "—",
          paid: p.paid,
          enrolled: n,
          status: (p.active ? "Active" : "Archived") as "Active" | "Archived",
        };
        setTimeout(() => toast(`Policy "${p.name}" created — ${n} employee(s) enrolled`), 0);
        return { ...s, policies: [...s.policies, policy], pol: { ...p, open: false } };
      }
      return { ...s, pol: { ...p, step: (p.step + 1) as 1 | 2 | 3, errors: {} } };
    });
  }, [toast]);

  // ---- Attendance ----
  const onAttDate = useCallback((v: string) => set((s) => ({ ...s, attDate: v })), []);
  const openKm = useCallback(() => set((s) => ({ ...s, km: { open: true, name: "", code: "" } })), []);
  const closeKm = useCallback(() => set((s) => ({ ...s, km: { ...s.km, open: false } })), []);
  const kmSetName = useCallback((v: string) => set((s) => ({ ...s, km: { ...s.km, name: v } })), []);
  const genKiosk = useCallback(() => set((s) => ({ ...s, km: { ...s.km, code: genCode() } })), []);
  const saveKiosk = useCallback(() => {
    set((s) => {
      if (!s.km.name.trim()) {
        setTimeout(() => toast("Kiosk name is required", "danger"), 0);
        return s;
      }
      if (!s.km.code) {
        setTimeout(() => toast("Generate an activation code first", "warn"), 0);
        return s;
      }
      const kiosk = { id: `k${Date.now()}`, name: s.km.name, status: "Waiting for activation" as const, activated: "—", today: 0, code: s.km.code };
      setTimeout(() => toast("Kiosk added — enter the code on the device to activate"), 0);
      return { ...s, kiosks: [...s.kiosks, kiosk], km: { ...s.km, open: false } };
    });
  }, [toast]);
  const deactivateKiosk = useCallback((id: string) => {
    set((s) => ({ ...s, kiosks: s.kiosks.filter((k) => k.id !== id) }));
    toast("Kiosk removed", "warn");
  }, [toast]);
  const togglePin = useCallback(() => set((s) => ({ ...s, pinReveal: !s.pinReveal })), []);
  const regenPin = useCallback(() => {
    set((s) => ({
      ...s,
      pinReveal: true,
      employees: s.employees.map((e) => (e.me ? { ...e, pin: genPin() } : e)),
    }));
    toast("New kiosk PIN generated");
  }, [toast]);

  // ---- Settings ----
  const toggle2fa = useCallback(() => {
    set((s) => {
      const was = s.sec.twofa;
      setTimeout(() => toast(was ? "Two-factor authentication disabled" : "Two-factor authentication enabled", was ? "warn" : "success"), 0);
      return { ...s, sec: { ...s.sec, twofa: !was } };
    });
  }, [toast]);
  const changePw = useCallback(() => toast("Password reset link sent to your email", "info"), [toast]);
  const connectAcct = useCallback(() => toast("Connecting accounts is coming soon", "info"), [toast]);
  const onMemberRole = useCallback((id: string, role: "Admin" | "Member") => {
    set((s) => ({ ...s, employees: s.employees.map((e) => (e.id === id ? { ...e, admin: role === "Admin" } : e)) }));
    toast("Role updated");
  }, [toast]);
  const leaveOrg = useCallback(() => toast("You're the only owner — transfer ownership first", "danger"), [toast]);
  const deleteOrg = useCallback(() => toast("Organization deletion requires email confirmation", "danger"), [toast]);
  const archiveTpl = useCallback((id: string) => {
    set((s) => {
      const t = s.templates.find((x) => x.id === id);
      const willArchive = t ? !t.archived : true;
      setTimeout(() => toast(willArchive ? "Template archived" : "Template restored", "info"), 0);
      return { ...s, templates: s.templates.map((x) => (x.id === id ? { ...x, archived: !x.archived } : x)) };
    });
  }, [toast]);
  const newTpl = useCallback(() => toast("Template builder is coming soon", "info"), [toast]);
  const saveOrgProfile = useCallback(() => toast("Organization profile saved"), [toast]);
  const syncCal = useCallback(() => toast("Calendar feed link copied — paste it into Google or Outlook", "info"), [toast]);
  const createOrg = useCallback(() => toast("Multi-organization support is coming soon", "info"), [toast]);
  const signOut = useCallback(() => toast("This is a prototype — you stay signed in", "info"), [toast]);
  const dismissNudge = useCallback((id: string) => set((s) => ({ ...s, nudgesDismissed: { ...s.nudgesDismissed, [id]: true } })), []);

  const value: Ctx = {
    state, set, me, isAdmin, toast,
    toggleTheme, setTheme, toggleRole,
    onEmpQ, onEmpWT, onEmpSort, empPage,
    openAddEmp, wizClose, wizBack, wizSetField, wizNext, wizDone,
    openInvites, closeInvites, resendInvite, revokeInvite,
    pNav, setPTab, toggleAdmin, startEditEmail, onEmailDraft, saveEmail, cancelEditEmail,
    setDocTab, onDocTpl, onDocQ, uploadDoc, remindDoc,
    openRun, closeRun, prSetField, createRun, reviewRun,
    setReqTab, toggleReq, toggleReqAll, bulkApprove, bulkDecline, reqAct,
    openRecord, openMyRecord, closeRecord, recSetField, saveRecord,
    calPrev, calNext, calToday,
    openPol, polClose, polBack, polSetField, polChoose, polCarry, polToggle, polToggleEmp, polNext,
    onAttDate, openKm, closeKm, kmSetName, genKiosk, saveKiosk, deactivateKiosk, togglePin, regenPin,
    toggle2fa, changePw, connectAcct, onMemberRole, leaveOrg, deleteOrg, archiveTpl, newTpl, saveOrgProfile,
    syncCal, createOrg, signOut, dismissNudge,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Ctx {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function todayISOExport() {
  return todayISO();
}
