import type { ReactNode } from "react";

export function EmptyState({
  title,
  body,
  cta,
}: {
  title: string;
  body: string;
  cta?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2.5 px-5 py-11 text-center">
      <div className="text-[15px] font-extrabold">{title}</div>
      <div className="text-[13px] text-(--grey-500)">{body}</div>
      {cta && <div className="mt-1.5">{cta}</div>}
    </div>
  );
}
