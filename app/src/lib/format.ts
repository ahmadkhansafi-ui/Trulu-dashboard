import { PILLS } from "./mockData";
import type { Employee } from "./types";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTHNAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const DOWS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function pill(status: string): { bg: string; fg: string } {
  return PILLS[status] ?? { bg: "#EEF1F5", fg: "#6B7280" };
}

export function initials(e: Pick<Employee, "first" | "last">): string {
  return `${e.first.charAt(0)}${e.last.charAt(0)}`.toUpperCase();
}

export function fullName(e: Pick<Employee, "first" | "last">): string {
  return `${e.first} ${e.last}`;
}

function ymd(iso: string): [number, number, number] {
  const [y, m, d] = iso.split("-").map(Number);
  return [y, m, d];
}

export function fmtD(iso: string): string {
  if (!iso) return "—";
  const [y, m, d] = ymd(iso);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function fmtShort(iso: string): string {
  if (!iso) return "—";
  const [, m, d] = ymd(iso);
  return `${MONTHS[m - 1]} ${d}`;
}

export function fmtRange(a: string, b: string): string {
  if (!a && !b) return "—";
  if (a === b) return fmtD(a);
  const [ay, am, ad] = ymd(a);
  const [by, bm, bd] = ymd(b);
  if (ay === by && am === bm) return `${MONTHS[am - 1]} ${ad} – ${bd}, ${ay}`;
  if (ay === by) return `${MONTHS[am - 1]} ${ad} – ${MONTHS[bm - 1]} ${bd}, ${ay}`;
  return `${fmtD(a)} – ${fmtD(b)}`;
}

export function weekdayHours(from: string, to: string): number {
  if (!from || !to) return 0;
  const start = new Date(`${from}T00:00`);
  const end = new Date(`${to}T00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return 0;
  let hours = 0;
  const cur = new Date(start);
  while (cur <= end) {
    const day = cur.getDay();
    if (day >= 1 && day <= 5) hours += 8;
    cur.setDate(cur.getDate() + 1);
  }
  return hours;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function genCode(): string {
  let out = "";
  for (let i = 0; i < 8; i++) out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return out;
}

export function genPin(): string {
  return String(1000 + Math.floor(Math.random() * 9000));
}

export function formatComp(e: Pick<Employee, "ctype" | "salary" | "rate">): string {
  if (e.ctype === "Salary") return `$${e.salary.toLocaleString()} / yr`;
  return e.rate;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export function isValidEmail(s: string): boolean {
  return EMAIL_RE.test(s);
}

export function toneColor(tone: "success" | "info" | "warn" | "danger" = "success"): string {
  return {
    success: "var(--green)",
    info: "var(--trulu-cyan)",
    warn: "var(--amber)",
    danger: "var(--coral)",
  }[tone];
}
