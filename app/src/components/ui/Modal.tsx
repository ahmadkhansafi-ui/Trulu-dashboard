"use client";

import type { ReactNode } from "react";

export function Modal({
  open,
  onClose,
  title,
  ariaLabel,
  width = 480,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  ariaLabel?: string;
  width?: number;
  children: ReactNode;
  footer?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(21,23,26,.45)", animation: "fadeIn .15s var(--ease-out)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-label={ariaLabel ?? title}
        aria-modal="true"
        className="flex max-h-[86vh] w-full flex-col rounded-[22px] bg-(--surface) shadow-[var(--shadow-lg)]"
        style={{ maxWidth: width, animation: "popIn .18s var(--ease-out)" }}
      >
        <div className="flex items-center gap-3 border-b border-(--border-subtle) px-6 py-4">
          <div className="text-[17px] font-extrabold">{title}</div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-auto cursor-pointer border-none bg-transparent p-1 text-xl leading-none text-(--grey-400) hover:text-(--ink)"
          >
            ×
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex items-center gap-2.5 border-t border-(--border-subtle) px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}
