import type { IconKey } from "@/components/icons";

export interface NavChild {
  label: string;
  href: string;
}
export interface NavSection {
  label: string;
  href: string;
  icon: IconKey;
  children?: NavChild[];
}

export const ADMIN_NAV: NavSection[] = [
  { label: "Home", href: "/home", icon: "home" },
  {
    label: "People", href: "/people/employees", icon: "people",
    children: [
      { label: "Employees", href: "/people/employees" },
      { label: "Documents", href: "/people/documents" },
    ],
  },
  {
    label: "Payroll", href: "/payroll/run", icon: "payroll",
    children: [
      { label: "Run payroll", href: "/payroll/run" },
      { label: "Taxes", href: "/payroll/taxes" },
      { label: "Reports", href: "/payroll/reports" },
    ],
  },
  {
    label: "Time off", href: "/time-off/requests", icon: "timeoff",
    children: [
      { label: "Requests", href: "/time-off/requests" },
      { label: "Calendar", href: "/time-off/calendar" },
      { label: "Policies", href: "/time-off/policies" },
    ],
  },
  {
    label: "Attendance", href: "/attendance/overview", icon: "attendance",
    children: [
      { label: "Overview", href: "/attendance/overview" },
      { label: "Kiosks", href: "/attendance/kiosks" },
    ],
  },
  {
    label: "Settings", href: "/settings/profile", icon: "settings",
    children: [
      { label: "My profile", href: "/settings/profile" },
      { label: "Organization", href: "/settings/organization" },
      { label: "Onboarding templates", href: "/settings/templates" },
    ],
  },
];

export const EMPLOYEE_NAV: NavSection[] = [
  { label: "My profile", href: "/me/profile", icon: "profile" },
  { label: "My time off", href: "/me/time-off", icon: "timeoff" },
  { label: "My documents", href: "/me/documents", icon: "docs" },
  { label: "Kiosk PIN", href: "/me/pin", icon: "pin" },
  { label: "Settings", href: "/me/settings", icon: "settings" },
];

interface HeaderInfo {
  accent: string;
  icon: IconKey;
}

const HDR: Record<string, HeaderInfo> = {
  "/people/employees": { accent: "var(--purple)", icon: "people" },
  "/people/documents": { accent: "var(--purple)", icon: "docs" },
  "/payroll/run": { accent: "var(--green)", icon: "payroll" },
  "/payroll/taxes": { accent: "var(--green)", icon: "payroll" },
  "/payroll/reports": { accent: "var(--green)", icon: "payroll" },
  "/time-off/requests": { accent: "var(--coral)", icon: "timeoff" },
  "/time-off/calendar": { accent: "var(--coral)", icon: "timeoff" },
  "/time-off/policies": { accent: "var(--coral)", icon: "docs" },
  "/attendance/overview": { accent: "var(--amber)", icon: "attendance" },
  "/attendance/kiosks": { accent: "var(--amber)", icon: "device" },
  "/settings/profile": { accent: "var(--trulu-blue)", icon: "settings" },
  "/settings/organization": { accent: "var(--trulu-blue)", icon: "settings" },
  "/settings/templates": { accent: "var(--trulu-blue)", icon: "docs" },
  "/me/profile": { accent: "var(--trulu-blue)", icon: "profile" },
  "/me/time-off": { accent: "var(--coral)", icon: "timeoff" },
  "/me/documents": { accent: "var(--purple)", icon: "docs" },
  "/me/pin": { accent: "var(--amber)", icon: "pin" },
  "/me/settings": { accent: "var(--trulu-blue)", icon: "settings" },
};

export function headerFor(pathname: string): HeaderInfo {
  if (pathname.startsWith("/people/employees/")) return { accent: "var(--purple)", icon: "people" };
  return HDR[pathname] ?? { accent: "var(--trulu-blue)", icon: "home" };
}

export interface Crumb {
  label: string;
  href: string | null;
}

const CRUMBS: Record<string, Crumb[]> = {
  "/home": [{ label: "Home", href: null }],
  "/people/employees": [{ label: "People", href: null }, { label: "Employees", href: null }],
  "/people/documents": [{ label: "People", href: null }, { label: "Documents", href: null }],
  "/payroll/run": [{ label: "Payroll", href: null }, { label: "Run payroll", href: null }],
  "/payroll/taxes": [{ label: "Payroll", href: null }, { label: "Taxes", href: null }],
  "/payroll/reports": [{ label: "Payroll", href: null }, { label: "Reports", href: null }],
  "/time-off/requests": [{ label: "Time off", href: null }, { label: "Requests", href: null }],
  "/time-off/calendar": [{ label: "Time off", href: null }, { label: "Calendar", href: null }],
  "/time-off/policies": [{ label: "Time off", href: null }, { label: "Policies", href: null }],
  "/attendance/overview": [{ label: "Attendance", href: null }, { label: "Overview", href: null }],
  "/attendance/kiosks": [{ label: "Attendance", href: null }, { label: "Kiosks", href: null }],
  "/settings/profile": [{ label: "Settings", href: null }, { label: "My profile", href: null }],
  "/settings/organization": [{ label: "Settings", href: null }, { label: "Organization", href: null }],
  "/settings/templates": [{ label: "Settings", href: null }, { label: "Onboarding templates", href: null }],
  "/me/profile": [{ label: "My profile", href: null }],
  "/me/time-off": [{ label: "My time off", href: null }],
  "/me/documents": [{ label: "My documents", href: null }],
  "/me/pin": [{ label: "Kiosk PIN", href: null }],
  "/me/settings": [{ label: "Settings", href: null }],
};

export function crumbsFor(pathname: string, employeeName?: string): Crumb[] {
  if (pathname.startsWith("/people/employees/")) {
    return [
      { label: "People", href: null },
      { label: "Employees", href: "/people/employees" },
      { label: employeeName ?? "Profile", href: null },
    ];
  }
  return CRUMBS[pathname] ?? [{ label: "Home", href: null }];
}
