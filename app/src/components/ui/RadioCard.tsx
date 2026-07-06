import type { ReactNode } from "react";

export function RadioCard({
  selected,
  onClick,
  title,
  desc,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex-1 cursor-pointer rounded-2xl border p-3.5 text-left transition-colors"
      style={{
        borderColor: selected ? "var(--trulu-blue)" : "var(--border-strong)",
        background: selected ? "var(--blue-50)" : "var(--surface)",
      }}
    >
      <div className="text-[13.5px] font-extrabold">{title}</div>
      <div className="mt-1 text-[12px] text-(--grey-500)">{desc}</div>
    </button>
  );
}

export function RadioRow({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick(); }}
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-left text-[13px]"
      style={{ borderColor: selected ? "var(--trulu-blue)" : "var(--border-strong)", background: selected ? "var(--blue-50)" : "var(--surface)" }}
    >
      <span
        className="flex h-4 w-4 flex-none items-center justify-center rounded-full border-2"
        style={{ borderColor: selected ? "var(--trulu-blue)" : "var(--border-strong)" }}
      >
        {selected && <span className="h-2 w-2 rounded-full bg-trulu-blue" />}
      </span>
      {children}
    </div>
  );
}
