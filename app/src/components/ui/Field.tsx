import type { ReactNode } from "react";

export function Field({
  label,
  error,
  helper,
  children,
}: {
  label: string;
  error?: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">{label}</label>
      {children}
      {helper && !error && <div className="text-[12px] text-(--grey-500)">{helper}</div>}
      {error && <div className="text-[12px] font-semibold text-coral">{error}</div>}
    </div>
  );
}

const inputCls =
  "h-9 w-full rounded-[10px] border border-(--border-strong) bg-(--surface) px-3 text-[13.5px] text-(--ink) outline-none focus:border-trulu-cyan focus:shadow-[var(--ring)]";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${inputCls} cursor-pointer ${props.className ?? ""}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-[10px] border border-(--border-strong) bg-(--surface) px-3 py-2 text-[13.5px] text-(--ink) outline-none focus:border-trulu-cyan focus:shadow-[var(--ring)] ${props.className ?? ""}`}
    />
  );
}
