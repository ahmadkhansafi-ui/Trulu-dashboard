"use client";

import { useApp } from "@/lib/store";
import { fullName, initials } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { Avatar } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Toggle";

export function SettingsProfile() {
  const { me, state, connectAcct, changePw, toggle2fa } = useApp();

  return (
    <div>
      <PageHeader icon="settings" accent="var(--trulu-blue)" title="My profile" subtitle="Your account, connections and security." />

      <div className="mt-5 flex flex-col gap-4">
        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-4 flex items-center gap-3.5">
            <Avatar color={me.color} initials={initials(me)} size={48} />
            <div>
              <div className="text-[16px] font-extrabold">{fullName(me)}</div>
              <div className="text-[13px] text-(--grey-500)">{me.title}</div>
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4.5">
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Work email</div>
              <div className="mt-1 text-sm font-semibold">{me.workEmail}</div>
            </div>
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Personal email</div>
              <div className="mt-1 text-sm font-semibold">{me.personalEmail}</div>
            </div>
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Phone</div>
              <div className="mt-1 text-sm font-semibold">{me.phone}</div>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3.5 text-[15px] font-extrabold">Connected accounts</div>
          <div className="flex items-center gap-3 border-t border-(--grey-100) py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--grey-100) text-[13px] font-extrabold">G</span>
            <div>
              <div className="text-[13.5px] font-bold">Google</div>
              <div className="text-xs text-(--grey-500)">Single sign-on</div>
            </div>
            <span className="ml-auto rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ background: "#DCF5EE", color: "#0F9578" }}>Connected</span>
          </div>
          <div className="flex items-center gap-3 border-t border-(--grey-100) py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--grey-100) text-[13px] font-extrabold">S</span>
            <div>
              <div className="text-[13.5px] font-bold">Slack</div>
              <div className="text-xs text-(--grey-500)">Time off notifications</div>
            </div>
            <button type="button" onClick={connectAcct} className="ml-auto cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">Connect</button>
          </div>
        </div>

        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3.5 text-[15px] font-extrabold">Security</div>
          <div className="flex items-center gap-3 border-t border-(--grey-100) py-3">
            <div>
              <div className="text-[13.5px] font-bold">Password</div>
              <div className="text-xs text-(--grey-500)">Last changed 3 months ago</div>
            </div>
            <button type="button" onClick={changePw} className="ml-auto cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">Change password</button>
          </div>
          <div className="flex items-center gap-3 border-t border-(--grey-100) py-3">
            <div>
              <div className="text-[13.5px] font-bold">Two-factor authentication</div>
              <div className="text-xs text-(--grey-500)">Currently {state.sec.twofa ? "On" : "Off"}</div>
            </div>
            <span className="ml-auto"><Toggle on={state.sec.twofa} onClick={toggle2fa} label="Two-factor authentication" /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
