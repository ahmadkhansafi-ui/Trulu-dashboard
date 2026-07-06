"use client";

export function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className="relative h-[22px] w-9 flex-none cursor-pointer rounded-full border-none transition-colors"
      style={{ background: on ? "var(--green)" : "var(--grey-300)" }}
    >
      <span
        className="absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow transition-[left]"
        style={{ left: on ? 18 : 2 }}
      />
    </button>
  );
}
