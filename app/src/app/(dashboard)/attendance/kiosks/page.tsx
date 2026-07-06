"use client";

import { useApp } from "@/lib/store";
import { pill } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { Modal } from "@/components/ui/Modal";
import { Field, TextInput } from "@/components/ui/Field";
import { Icon } from "@/components/icons";

export default function KiosksPage() {
  const { state, openKm, closeKm, kmSetName, genKiosk, saveKiosk, deactivateKiosk } = useApp();
  const km = state.km;

  return (
    <div>
      <PageHeader
        icon="device"
        accent="var(--amber)"
        title="Kiosks"
        subtitle="Turn any tablet or computer into a time clock."
        actions={<Button size="sm" onClick={openKm}>Add kiosk</Button>}
      />

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <HowItWorks n={1} title="Add a kiosk" body="Here to get an 8-character activation code." />
        <HowItWorks n={2} title="Enter the code" body="At trulu.app/kiosk on the device you want to use." />
        <HowItWorks n={3} title="Team clocks in" body="With their personal 4-digit Kiosk PIN." />
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        {state.kiosks.map((k) => {
          const p = pill(k.status);
          const codeShow = !!k.code && k.status !== "Active";
          return (
            <div key={k.id} className="flex flex-wrap items-center gap-3.5 rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-(--grey-100) text-(--grey-500)"><Icon name="device" size={18} /></span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold">{k.name}</div>
                <div className="mt-0.5 text-[12.5px] text-(--grey-500)">Activated {k.activated} · {k.today} punches today</div>
              </div>
              {codeShow && (
                <span className="rounded-lg bg-(--grey-100) px-2.5 py-1 font-mono text-[13px] font-bold tracking-[.08em]">{k.code}</span>
              )}
              <span className="ml-auto"><StatusPill label={k.status} bg={p.bg} fg={p.fg} /></span>
              <button
                type="button"
                onClick={() => deactivateKiosk(k.id)}
                className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-coral hover:text-[#D5493C]"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <Modal
        open={km.open}
        onClose={closeKm}
        title="Add kiosk"
        ariaLabel="Add kiosk"
        footer={
          <>
            <button type="button" onClick={closeKm} className="ml-auto cursor-pointer border-none bg-transparent px-3 py-2 text-[13px] font-bold text-(--grey-500)">Cancel</button>
            <Button onClick={saveKiosk}>Add kiosk</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Field label="Kiosk name">
            <TextInput placeholder="Break room tablet" value={km.name} onChange={(e) => kmSetName(e.target.value)} />
          </Field>
          {km.code ? (
            <div className="rounded-2xl bg-(--blue-50) p-4 text-center">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-500)">Activation code</div>
              <div className="my-2 font-mono text-2xl font-extrabold tracking-[.12em]">{km.code}</div>
              <div className="text-xs text-(--grey-500)">Enter this at trulu.app/kiosk on the device. Expires in 15 minutes.</div>
            </div>
          ) : (
            <button
              type="button"
              onClick={genKiosk}
              className="cursor-pointer rounded-2xl border border-dashed border-(--border-strong) bg-(--surface) py-3.5 text-[13.5px] font-bold text-trulu-blue hover:border-trulu-blue"
            >
              Generate 8-character activation code
            </button>
          )}
          <div className="text-xs text-(--grey-500)">Employees clock in and out on this device using their personal Kiosk PIN.</div>
        </div>
      </Modal>
    </div>
  );
}

function HowItWorks({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-(--border-subtle) bg-(--surface) p-4">
      <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-(--blue-50) text-[13px] font-extrabold text-trulu-blue">{n}</div>
      <div className="text-[13.5px] font-extrabold">{title}</div>
      <div className="mt-1 text-xs text-(--grey-500)">{body}</div>
    </div>
  );
}
