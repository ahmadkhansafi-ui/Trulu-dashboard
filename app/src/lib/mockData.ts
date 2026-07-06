import type {
  Employee,
  DocRecord,
  PayrollRun,
  TimeOffRequest,
  TimeOffPolicy,
  Kiosk,
  OnboardingTemplate,
  Invite,
  Nudge,
  Balances,
  Punch,
} from "./types";

export const ORG_NAME = "Bluebird Health";
export const WORK_ADDR = "410 Harbor Ave, Suite 200, Seattle, WA 98121";
export const DOC_TYPES = [
  "Medical license",
  "CPR/BLS certification",
  "Immunization records",
  "Government ID",
  "Background check",
  "Signed handbook",
];

export const PILLS: Record<string, { bg: string; fg: string }> = {
  Expired: { bg: "#FFE7E4", fg: "#D5493C" },
  Expiring: { bg: "#FFF1D6", fg: "#A96F00" },
  Pending: { bg: "#D6F0FB", fg: "#1374A2" },
  Deferred: { bg: "#EAE6FE", fg: "#5D4ED1" },
  Uploaded: { bg: "#DCF5EE", fg: "#0F9578" },
  Waived: { bg: "#EEF1F5", fg: "#6B7280" },
  Approved: { bg: "#DCF5EE", fg: "#0F9578" },
  Declined: { bg: "#FFE7E4", fg: "#D5493C" },
  Cancelled: { bg: "#EEF1F5", fg: "#6B7280" },
  Draft: { bg: "#FFF1D6", fg: "#A96F00" },
  Paid: { bg: "#DCF5EE", fg: "#0F9578" },
  Active: { bg: "#DCF5EE", fg: "#0F9578" },
  Archived: { bg: "#EEF1F5", fg: "#6B7280" },
  Invited: { bg: "#D6F0FB", fg: "#1374A2" },
  "Waiting for activation": { bg: "#FFF1D6", fg: "#A96F00" },
};

export const DOC_COLORS: Record<string, string> = {
  Expired: "var(--coral)",
  Expiring: "var(--amber)",
  Pending: "var(--trulu-blue)",
  Deferred: "var(--purple)",
  Uploaded: "var(--green)",
  Waived: "var(--grey-400)",
};

export const HOLIDAYS: Record<string, string> = {
  "2026-07-03": "Independence Day (obs.)",
  "2026-09-07": "Labor Day",
  "2026-11-26": "Thanksgiving",
  "2026-11-27": "Day after Thanksgiving",
  "2026-12-25": "Christmas Day",
  "2027-01-01": "New Year's Day",
};

export const NUDGES: Nudge[] = [
  {
    id: "n1",
    glyph: "$",
    title: "Review your July payroll draft",
    desc: "Your Jul 1 – 15 run is drafted. Review earnings before the Jul 20 pay date.",
    cta: "Review payroll",
    route: "payroll.run",
    color: "var(--trulu-blue)",
  },
  {
    id: "n2",
    glyph: "!",
    title: "2 credentials need attention",
    desc: "Priya's medical license has expired and Maya's expires in 25 days.",
    cta: "Open documents",
    route: "people.documents",
    color: "var(--coral)",
  },
  {
    id: "n3",
    glyph: "+",
    title: "Finish inviting your team",
    desc: "1 invite is still pending. Onboarding documents attach automatically.",
    cta: "View employees",
    route: "people.employees",
    color: "var(--amber)",
  },
];

export const initialEmployees: Employee[] = [
  {
    id: "e1", first: "Alex", last: "Rivera", title: "Office Manager", dept: "Operations",
    wtype: "Full-time", workEmail: "alex@bluebirdhealth.com", personalEmail: "alex.rivera@gmail.com",
    phone: "(206) 555-0114", manager: null, start: "2023-02-01", country: "United States",
    ctype: "Salary", salary: 78000, rate: "", admin: true, me: true, birthday: "1991-07-21",
    pin: "4821", color: "var(--trulu-blue)", home: "88 Alder St, Apt 12, Seattle, WA",
  },
  {
    id: "e2", first: "Maya", last: "Chen", title: "Medical Director", dept: "Clinical",
    wtype: "Full-time", workEmail: "maya@bluebirdhealth.com", personalEmail: "maya.chen@gmail.com",
    phone: "(206) 555-0182", manager: "e1", start: "2022-09-12", country: "United States",
    ctype: "Salary", salary: 189000, rate: "", admin: true, me: false, birthday: "1984-03-02",
    pin: "7305", color: "var(--purple)", home: "2203 Queen Anne Ave N, Seattle, WA",
  },
  {
    id: "e3", first: "Jordan", last: "Lee", title: "Registered Nurse", dept: "Clinical",
    wtype: "Full-time", workEmail: "jordan@bluebirdhealth.com", personalEmail: "jordan.lee@gmail.com",
    phone: "(206) 555-0147", manager: "e2", start: "2024-01-08", country: "United States",
    ctype: "Salary", salary: 74000, rate: "", admin: false, me: false, birthday: "1995-11-14",
    pin: "1930", color: "var(--green)", home: "510 Fremont Pl N, Seattle, WA",
  },
  {
    id: "e4", first: "Sam", last: "Patel", title: "Medical Assistant", dept: "Clinical",
    wtype: "Part-time", workEmail: "sam@bluebirdhealth.com", personalEmail: "sam.patel@gmail.com",
    phone: "(206) 555-0166", manager: "e2", start: "2024-06-03", country: "United States",
    ctype: "Hourly", salary: 0, rate: "$24.50 / hr", admin: false, me: false, birthday: "1999-07-09",
    pin: "5512", color: "var(--amber)", home: "77 Yesler Way, Seattle, WA",
  },
  {
    id: "e5", first: "Tara", last: "Nguyen", title: "Front Desk Coordinator", dept: "Operations",
    wtype: "Full-time", workEmail: "tara@bluebirdhealth.com", personalEmail: "tara.nguyen@gmail.com",
    phone: "(206) 555-0139", manager: "e1", start: "2024-07-15", country: "United States",
    ctype: "Salary", salary: 52000, rate: "", admin: false, me: false, birthday: "1997-04-18",
    pin: "8064", color: "var(--pink)", home: "1409 Boren Ave, Seattle, WA",
  },
  {
    id: "e6", first: "Diego", last: "Morales", title: "Billing Specialist", dept: "Operations",
    wtype: "Full-time", workEmail: "diego@bluebirdhealth.com", personalEmail: "diego.morales@gmail.com",
    phone: "(206) 555-0121", manager: "e1", start: "2023-10-02", country: "United States",
    ctype: "Salary", salary: 61000, rate: "", admin: false, me: false, birthday: "1990-12-01",
    pin: "2247", color: "var(--coral)", home: "3312 California Ave SW, Seattle, WA",
  },
  {
    id: "e7", first: "Priya", last: "Shah", title: "Nurse Practitioner", dept: "Clinical",
    wtype: "Full-time", workEmail: "priya@bluebirdhealth.com", personalEmail: "priya.shah@gmail.com",
    phone: "(206) 555-0158", manager: "e2", start: "2023-05-22", country: "United States",
    ctype: "Salary", salary: 118000, rate: "", admin: false, me: false, birthday: "1988-08-27",
    pin: "6671", color: "var(--trulu-cyan)", home: "901 12th Ave E, Seattle, WA",
  },
  {
    id: "e8", first: "Noah", last: "Kim", title: "IT Support", dept: "Operations",
    wtype: "Contractor", workEmail: "noah@bluebirdhealth.com", personalEmail: "noah.kim@gmail.com",
    phone: "(206) 555-0173", manager: "e1", start: "2025-03-10", country: "United States",
    ctype: "Hourly", salary: 0, rate: "$58.00 / hr", admin: false, me: false, birthday: "1993-01-30",
    pin: "9018", color: "var(--blue-700)", home: "119 N 85th St, Seattle, WA",
  },
  {
    id: "e9", first: "Elena", last: "Volkov", title: "Physical Therapist", dept: "Clinical",
    wtype: "Part-time", workEmail: "elena@bluebirdhealth.com", personalEmail: "elena.volkov@gmail.com",
    phone: "(206) 555-0195", manager: "e2", start: "2025-09-01", country: "United States",
    ctype: "Hourly", salary: 0, rate: "$41.00 / hr", admin: false, me: false, birthday: "1992-05-05",
    pin: "3386", color: "var(--purple)", home: "2515 Eastlake Ave E, Seattle, WA",
  },
];

export const initialBalances: Balances = {
  e1: { Vacation: 96, "Sick leave": 56 },
  e2: { Vacation: 48, "Sick leave": 64 },
  e3: { Vacation: 64, "Sick leave": 40 },
  e4: { Vacation: 40, "Sick leave": 24 },
  e5: { Vacation: 72, "Sick leave": 56 },
  e6: { Vacation: 56, "Sick leave": 48 },
  e7: { Vacation: 80, "Sick leave": 64 },
  e8: {},
  e9: { Vacation: 32, "Sick leave": 16 },
};

export const initialDocs: DocRecord[] = [
  { id: "d1", emp: "e2", tpl: "Medical license", status: "Expiring", expiry: "2026-07-28" },
  { id: "d2", emp: "e7", tpl: "Medical license", status: "Expired", expiry: "2026-06-12" },
  { id: "d3", emp: "e3", tpl: "CPR/BLS certification", status: "Expiring", expiry: "2026-08-02" },
  { id: "d4", emp: "e4", tpl: "CPR/BLS certification", status: "Pending", expiry: "" },
  { id: "d5", emp: "e5", tpl: "Government ID", status: "Uploaded", expiry: "2030-04-18" },
  { id: "d6", emp: "e2", tpl: "Immunization records", status: "Uploaded", expiry: "" },
  { id: "d7", emp: "e3", tpl: "Immunization records", status: "Uploaded", expiry: "" },
  { id: "d8", emp: "e6", tpl: "Background check", status: "Uploaded", expiry: "" },
  { id: "d9", emp: "e8", tpl: "Background check", status: "Deferred", expiry: "" },
  { id: "d10", emp: "e9", tpl: "Signed handbook", status: "Pending", expiry: "" },
  { id: "d11", emp: "e4", tpl: "Signed handbook", status: "Uploaded", expiry: "" },
  { id: "d12", emp: "e8", tpl: "Signed handbook", status: "Waived", expiry: "" },
  { id: "d13", emp: "e9", tpl: "Medical license", status: "Uploaded", expiry: "2027-11-30" },
  { id: "d14", emp: "e7", tpl: "CPR/BLS certification", status: "Uploaded", expiry: "2027-02-15" },
  { id: "d15", emp: "e1", tpl: "Government ID", status: "Uploaded", expiry: "2031-02-09" },
  { id: "d16", emp: "e1", tpl: "Signed handbook", status: "Pending", expiry: "" },
];

export const initialRuns: PayrollRun[] = [
  { id: "p4", start: "2026-07-01", end: "2026-07-15", pay: "2026-07-20", status: "Draft", emps: 9, total: "$41,320" },
  { id: "p3", start: "2026-06-16", end: "2026-06-30", pay: "2026-07-03", status: "Paid", emps: 9, total: "$40,878" },
  { id: "p2", start: "2026-06-01", end: "2026-06-15", pay: "2026-06-19", status: "Paid", emps: 9, total: "$40,878" },
  { id: "p1", start: "2026-05-16", end: "2026-05-31", pay: "2026-06-04", status: "Paid", emps: 8, total: "$39,942" },
];

export const initialRequests: TimeOffRequest[] = [
  { id: "r1", emp: "e3", policy: "Vacation", from: "2026-07-06", to: "2026-07-10", note: "Family trip to Oregon", hours: 40, status: "Pending" },
  { id: "r2", emp: "e5", policy: "Sick leave", from: "2026-07-06", to: "2026-07-06", note: "Dentist appointment", hours: 8, status: "Pending" },
  { id: "r3", emp: "e2", policy: "Vacation", from: "2026-07-20", to: "2026-07-24", note: "", hours: 40, status: "Approved" },
  { id: "r4", emp: "e7", policy: "Vacation", from: "2026-07-16", to: "2026-07-17", note: "Long weekend", hours: 16, status: "Approved" },
  { id: "r5", emp: "e4", policy: "Unpaid leave", from: "2026-08-03", to: "2026-08-07", note: "Moving apartments", hours: 40, status: "Declined" },
  { id: "r6", emp: "e6", policy: "Vacation", from: "2026-07-01", to: "2026-07-01", note: "", hours: 8, status: "Approved" },
  { id: "r7", emp: "e9", policy: "Sick leave", from: "2026-06-22", to: "2026-06-22", note: "", hours: 8, status: "Cancelled" },
  { id: "r8", emp: "e1", policy: "Vacation", from: "2026-08-10", to: "2026-08-14", note: "Cabin week", hours: 40, status: "Approved" },
];

export const initialPolicies: TimeOffPolicy[] = [
  { id: "pl1", name: "Vacation", type: "Vacation", allowance: "120 h / yr", accrual: "Lump sum on Jan 1", paid: true, enrolled: 8, status: "Active" },
  { id: "pl2", name: "Sick leave", type: "Sick", allowance: "64 h / yr", accrual: "Lump sum on Jan 1", paid: true, enrolled: 9, status: "Active" },
  { id: "pl3", name: "Unpaid leave", type: "Leave", allowance: "Unlimited", accrual: "—", paid: false, enrolled: 9, status: "Active" },
  { id: "pl4", name: "Parental leave", type: "Leave", allowance: "240 h", accrual: "On request", paid: true, enrolled: 8, status: "Active" },
];

export const initialPunches: Record<string, Punch[]> = {
  "2026-07-03": [
    { emp: "e5", type: "Clock in", time: "8:01 AM", kiosk: "Front desk iPad" },
    { emp: "e3", type: "Clock in", time: "8:12 AM", kiosk: "Front desk iPad" },
    { emp: "e2", type: "Clock in", time: "8:29 AM", kiosk: "Front desk iPad" },
    { emp: "e6", type: "Clock in", time: "8:47 AM", kiosk: "Back office Mac mini" },
    { emp: "e4", type: "Clock in", time: "9:02 AM", kiosk: "Front desk iPad" },
    { emp: "e4", type: "Clock out", time: "1:04 PM", kiosk: "Front desk iPad" },
  ],
  "2026-07-02": [
    { emp: "e5", type: "Clock in", time: "7:58 AM", kiosk: "Front desk iPad" },
    { emp: "e3", type: "Clock in", time: "8:05 AM", kiosk: "Front desk iPad" },
    { emp: "e5", type: "Clock out", time: "4:31 PM", kiosk: "Front desk iPad" },
    { emp: "e3", type: "Clock out", time: "4:47 PM", kiosk: "Front desk iPad" },
  ],
};

export const initialKiosks: Kiosk[] = [
  { id: "k1", name: "Front desk iPad", status: "Active", activated: "Mar 4, 2026", today: 5 },
  { id: "k2", name: "Back office Mac mini", status: "Active", activated: "Apr 12, 2026", today: 2 },
];

export const initialTemplates: OnboardingTemplate[] = [
  { id: "t1", name: "Clinical staff", docs: ["Medical license", "CPR/BLS certification", "Immunization records", "Government ID", "Background check", "Signed handbook"], archived: false },
  { id: "t2", name: "Front office", docs: ["Government ID", "Background check", "Signed handbook"], archived: false },
  { id: "t3", name: "Contractors", docs: ["Government ID", "Signed handbook"], archived: false },
  { id: "t4", name: "2025 compliance pack", docs: ["Signed handbook"], archived: true },
];

export const initialInvites: Invite[] = [
  { id: "i1", name: "Rosa Delgado", email: "rosa.delgado@gmail.com", title: "Medical Assistant", sent: "Jun 28, 2026" },
];
