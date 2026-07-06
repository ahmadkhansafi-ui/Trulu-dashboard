export type Role = "admin" | "employee";
export type Theme = "light" | "dark";

export type WorkerType = "Full-time" | "Part-time" | "Contractor";
export type CompType = "Salary" | "Hourly";

export interface Employee {
  id: string;
  first: string;
  last: string;
  title: string;
  dept: string;
  wtype: WorkerType;
  workEmail: string;
  personalEmail: string;
  phone: string;
  manager: string | null;
  start: string; // ISO date
  country: string;
  ctype: CompType;
  salary: number; // 0 if hourly
  rate: string; // e.g. "$24.50 / hr", '' if salaried
  admin: boolean;
  me: boolean;
  birthday: string; // ISO date or ''
  pin: string;
  color: string;
  home: string;
  invited?: boolean;
}

export type DocStatus =
  | "Expired"
  | "Expiring"
  | "Pending"
  | "Deferred"
  | "Uploaded"
  | "Waived";

export interface DocRecord {
  id: string;
  emp: string;
  tpl: string;
  status: DocStatus;
  expiry: string; // ISO date or ''
}

export type RunStatus = "Draft" | "Paid";

export interface PayrollRun {
  id: string;
  start: string;
  end: string;
  pay: string;
  status: RunStatus;
  emps: number;
  total: string;
}

export type RequestStatus = "Pending" | "Approved" | "Declined" | "Cancelled";

export interface TimeOffRequest {
  id: string;
  emp: string;
  policy: string;
  from: string;
  to: string;
  note: string;
  hours: number;
  status: RequestStatus;
}

export type PolicyStatus = "Active" | "Archived";

export interface TimeOffPolicy {
  id: string;
  name: string;
  type: string;
  allowance: string; // "120 h / yr" | "Unlimited"
  accrual: string; // "Lump sum on Jan 1" | "—"
  paid: boolean;
  enrolled: number;
  status: PolicyStatus;
}

export interface Punch {
  emp: string;
  type: "Clock in" | "Clock out";
  time: string;
  kiosk: string;
}

export type KioskStatus = "Active" | "Waiting for activation";

export interface Kiosk {
  id: string;
  name: string;
  status: KioskStatus;
  activated: string;
  today: number;
  code?: string;
}

export interface OnboardingTemplate {
  id: string;
  name: string;
  docs: string[];
  archived: boolean;
}

export interface Invite {
  id: string;
  name: string;
  email: string;
  title: string;
  sent: string;
}

export type ToastTone = "success" | "info" | "warn" | "danger";

export interface ToastItem {
  id: string;
  msg: string;
  color: string;
}

export interface Nudge {
  id: string;
  glyph: string;
  title: string;
  desc: string;
  cta: string;
  route: string;
  color: string;
}

export type Balances = Record<string, Record<string, number>>;

export interface AddEmployeeWizardState {
  open: boolean;
  step: 1 | 2 | 3 | 4;
  first: string;
  last: string;
  email: string;
  title: string;
  start: string;
  wtype: WorkerType;
  ctype: CompType;
  salary: string;
  docsTemplate: string;
  errors: Record<string, string>;
}

export interface PayrollRunModalState {
  open: boolean;
  start: string;
  end: string;
  payDate: string;
  errors: Record<string, string>;
}

export interface RecordTimeOffState {
  open: boolean;
  mine: boolean;
  emp: string;
  policy: string;
  from: string;
  to: string;
  hours: string;
  note: string;
  hoursTouched: boolean;
  errors: Record<string, string>;
}

export interface PolicyWizardState {
  open: boolean;
  step: 1 | 2 | 3;
  name: string;
  type: string;
  desc: string;
  limited: "limited" | "unlimited";
  paid: boolean;
  accrual: string;
  hours: string;
  carry: "all" | "some" | "lose";
  carryMax: string;
  maxBal: string;
  autoEnroll: boolean;
  active: boolean;
  enrolled: Record<string, boolean>;
  errors: Record<string, string>;
}

export interface KioskModalState {
  open: boolean;
  name: string;
  code: string;
}

export interface AppState {
  theme: Theme;
  role: Role;
  profileId: string;
  profileTab: "work" | "pay" | "personal" | "timeoff";
  editEmail: boolean;
  emailDraft: string;
  toasts: ToastItem[];
  nudgesDismissed: Record<string, boolean>;

  emp: { q: string; wt: string; sortKey: "name" | "title" | "wtype"; sortDir: 1 | -1; page: number };
  wiz: AddEmployeeWizardState;

  invitesOpen: boolean;
  invites: Invite[];

  employees: Employee[];
  balances: Balances;

  docs: DocRecord[];
  docTab: string;
  docTpl: string;
  docQ: string;

  runs: PayrollRun[];
  pr: PayrollRunModalState;

  requests: TimeOffRequest[];
  reqTab: string;
  selReq: Record<string, boolean>;
  rec: RecordTimeOffState;

  cal: { y: number; m: number };
  policies: TimeOffPolicy[];
  pol: PolicyWizardState;

  punches: Record<string, Punch[]>;
  attDate: string;
  kiosks: Kiosk[];
  km: KioskModalState;
  pinReveal: boolean;

  sec: { twofa: boolean };
  templates: OnboardingTemplate[];
}
