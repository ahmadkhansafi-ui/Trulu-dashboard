import type { ReactNode } from "react";
import { Icon, type IconKey } from "./icons";

export function PageHeader({
  icon,
  accent,
  title,
  subtitle,
  actions,
}: {
  icon: IconKey;
  accent: string;
  title: string;
  subtitle: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-3.5">
        <div
          className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-2xl text-white shadow-[var(--shadow-sm)]"
          style={{ background: accent }}
        >
          <Icon name={icon} size={24} />
        </div>
        <div>
          <h1 className="m-0 font-display text-[26px] font-extrabold tracking-[-0.02em]">{title}</h1>
          <div className="mt-1 text-[13.5px] text-(--grey-500)">{subtitle}</div>
        </div>
      </div>
      {actions && <div className="ml-auto flex items-center gap-2.5">{actions}</div>}
    </div>
  );
}
