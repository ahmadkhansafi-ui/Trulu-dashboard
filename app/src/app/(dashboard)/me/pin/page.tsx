"use client";

import { useApp } from "@/lib/store";
import { ORG_NAME } from "@/lib/mockData";
import { PageHeader } from "@/components/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { pill } from "@/lib/format";
import { Icon } from "@/components/icons";

export default function KioskPinPage() {
  const { state, me, togglePin, regenPin } = useApp();

  return (
    <div>
      <PageHeader icon="pin" accent="var(--amber)" title="Kiosk PIN" subtitle={`Your personal code for clocking in and out on any ${ORG_NAME} kiosk.`} />

      <div className="mt-5 flex flex-col gap-4">
        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-6 text-center shadow-[var(--shadow-sm)]">
          <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Your PIN</div>
          <div className="my-3 font-display text-[44px] font-extrabold tracking-[.1em]">{state.pinReveal ? me.pin : "••••"}</div>
          <div className="flex justify-center gap-2.5">
            <button type="button" onClick={togglePin} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-4 py-2 text-[13px] font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
              {state.pinReveal ? "Hide PIN" : "Show PIN"}
            </button>
            <button type="button" onClick={regenPin} className="cursor-pointer rounded-full border-none bg-trulu-blue px-4 py-2 text-[13px] font-bold text-white shadow-[var(--shadow-sm)] hover:brightness-[1.06]">
              Generate new PIN
            </button>
          </div>
          <div className="mx-auto mt-4 max-w-sm text-xs leading-relaxed text-(--grey-500)">
            Keep it to yourself — your PIN identifies you on shared devices.
            <br />
            Generating a new one takes effect immediately on all kiosks.
          </div>
        </div>

        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3 text-[15px] font-extrabold">Where you can clock in</div>
          {state.kiosks.map((k) => {
            const p = pill(k.status);
            return (
              <div key={k.id} className="flex items-center gap-3 border-t border-(--grey-100) py-3 first:border-t-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--grey-100) text-(--grey-500)"><Icon name="device" size={16} /></span>
                <span className="text-[13.5px] font-bold">{k.name}</span>
                <span className="ml-auto"><StatusPill label={k.status} bg={p.bg} fg={p.fg} /></span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
