"use client";

import { useApp } from "@/lib/store";

export function ToastStack() {
  const { state } = useApp();
  if (!state.toasts.length) return null;
  return (
    <div className="fixed bottom-5 right-5 z-[200] flex flex-col gap-2">
      {state.toasts.map((t) => (
        <div
          key={t.id}
          className="flex max-w-sm items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-semibold shadow-[var(--shadow-lg)]"
          style={{ background: "var(--toast-bg)", color: "var(--toast-fg)", animation: "toastIn .18s var(--ease-out)" }}
        >
          <span className="h-2 w-2 flex-none rounded-full" style={{ background: t.color }} />
          {t.msg}
        </div>
      ))}
    </div>
  );
}
