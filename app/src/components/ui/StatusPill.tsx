export function StatusPill({ label, bg, fg, dot = false }: { label: string; bg: string; fg: string; dot?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-bold"
      style={{ background: bg, color: fg }}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: fg }} />}
      {label}
    </span>
  );
}
