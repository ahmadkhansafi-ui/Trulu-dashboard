import type { ReactNode } from "react";

export function Card({ children, className = "", padding = "p-5" }: { children: ReactNode; className?: string; padding?: string }) {
  return (
    <div className={`rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)] ${padding} ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <div className="mb-4 text-[15px] font-extrabold">{children}</div>;
}

export function Avatar({ color, initials, size = 32 }: { color: string; initials: string; size?: number }) {
  return (
    <div
      className="flex flex-none items-center justify-center rounded-full font-extrabold text-white"
      style={{ background: color, width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}

export function FieldView({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}
