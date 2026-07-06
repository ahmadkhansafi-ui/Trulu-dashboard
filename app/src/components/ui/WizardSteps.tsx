export function WizardSteps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        const bg = done ? "var(--blue-100)" : active ? "var(--trulu-blue)" : "var(--grey-100)";
        const fg = done ? "var(--blue-700)" : active ? "#fff" : "var(--grey-400)";
        const lc = done || active ? "var(--ink)" : "var(--grey-400)";
        return (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className="flex h-6 w-6 flex-none items-center justify-center rounded-full text-[11px] font-extrabold"
              style={{ background: bg, color: fg }}
            >
              {done ? "✓" : n}
            </div>
            <div className="truncate text-[12px] font-bold" style={{ color: lc }}>
              {label}
            </div>
            {n < steps.length && <div className="h-px flex-1" style={{ background: "var(--border-subtle)" }} />}
          </div>
        );
      })}
    </div>
  );
}
