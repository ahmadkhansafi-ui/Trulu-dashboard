export type IconKey =
  | "home" | "people" | "payroll" | "timeoff" | "attendance"
  | "settings" | "profile" | "docs" | "pin" | "device";

const PATHS: Record<IconKey, React.ReactNode> = {
  home: (
    <>
      <path d="M3 9.7 12 2.8l9 6.9" />
      <path d="M5 9v11.2h14V9" />
      <path d="M9.5 20.2v-6h5v6" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M3.2 20v-1a5.8 5.8 0 0 1 11.6 0v1" />
      <circle cx="17.4" cy="8.6" r="2.5" />
      <path d="M18 20v-1a5.2 5.2 0 0 0-2.4-4.4" />
    </>
  ),
  payroll: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2.5" />
      <path d="M3 10.5h18" />
      <path d="M6.5 14.6h3.2" />
    </>
  ),
  timeoff: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M8 2.6v4" />
      <path d="M16 2.6v4" />
    </>
  ),
  attendance: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2V12l3.2 2.1" />
    </>
  ),
  settings: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
      <circle cx="15" cy="7" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="9" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="17" r="2.2" fill="currentColor" stroke="none" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21v-1a7.5 7.5 0 0 1 15 0v1" />
    </>
  ),
  docs: (
    <>
      <path d="M6.5 2.5h7l4.5 4.5V21.5h-11.5z" />
      <path d="M13.5 2.5v4.5h4.5" />
      <path d="M9 13.5h6" />
      <path d="M9 17h6" />
    </>
  ),
  pin: (
    <>
      <path d="M9 3v18" />
      <path d="M15 3v18" />
      <path d="M3.2 9h17.6" />
      <path d="M3.2 15h17.6" />
    </>
  ),
  device: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <path d="M10.5 18h3" />
    </>
  ),
};

export function Icon({ name, size = 20, className = "" }: { name: IconKey; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}
