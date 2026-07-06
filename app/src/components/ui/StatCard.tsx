import type { ReactNode } from "react";

export function StatCard({
  eyebrow,
  value,
  sub,
  dotColor,
  onClick,
}: {
  eyebrow: string;
  value: ReactNode;
  sub?: string;
  dotColor?: string;
  onClick?: () => void;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={`rounded-2xl border border-(--border-subtle) bg-(--surface) p-4 text-left shadow-[var(--shadow-sm)] ${
        onClick ? "cursor-pointer transition-transform hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]" : ""
      }`}
    >
      <div className="flex items-center gap-1.5">
        {dotColor && <span className="h-2 w-2 rounded-full" style={{ background: dotColor }} />}
        <span className="text-[10.5px] font-extrabold uppercase tracking-[.06em] text-(--grey-500)">{eyebrow}</span>
      </div>
      <div className="mt-1.5 font-display text-2xl font-extrabold">{value}</div>
      {sub && <div className="text-xs text-(--grey-500)">{sub}</div>}
    </Comp>
  );
}
