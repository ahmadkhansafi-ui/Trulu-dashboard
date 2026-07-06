"use client";

import { useApp } from "@/lib/store";
import { ORG_NAME, WORK_ADDR } from "@/lib/mockData";
import { fullName, initials } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { Avatar } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Field";

export default function OrganizationSettingsPage() {
  const { state, onMemberRole, leaveOrg, deleteOrg, saveOrgProfile } = useApp();

  return (
    <div>
      <PageHeader icon="settings" accent="var(--trulu-blue)" title="Organization" subtitle="Company profile, members and account-level settings." />

      <div className="mt-5 flex flex-col gap-4">
        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-4 flex items-center">
            <div className="text-[15px] font-extrabold">Profile</div>
            <Button size="sm" className="ml-auto" onClick={saveOrgProfile}>Save</Button>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4.5">
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Organization name</div>
              <div className="mt-1 text-sm font-semibold">{ORG_NAME}</div>
            </div>
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Industry</div>
              <div className="mt-1 text-sm font-semibold">Healthcare</div>
            </div>
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">EIN</div>
              <div className="mt-1 text-sm font-semibold">••-•••4821</div>
            </div>
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Address</div>
              <div className="mt-1 text-sm font-semibold">{WORK_ADDR}</div>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3.5 text-[15px] font-extrabold">Members</div>
          {state.employees.map((e) => (
            <div key={e.id} className="flex items-center gap-3 border-t border-(--grey-100) py-3 first:border-t-0">
              <Avatar color={e.color} initials={initials(e)} size={30} />
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-bold">{fullName(e)}</div>
                <div className="truncate text-xs text-(--grey-500)">{e.workEmail}</div>
              </div>
              <Select
                aria-label="Member role"
                value={e.admin ? "Admin" : "Member"}
                onChange={(ev) => onMemberRole(e.id, ev.target.value as "Admin" | "Member")}
                className="ml-auto w-28"
              >
                <option>Admin</option>
                <option>Member</option>
              </Select>
            </div>
          ))}
        </div>

        <div className="rounded-[18px] border border-coral/40 bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3.5 text-[15px] font-extrabold text-[#D5493C]">Danger zone</div>
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={leaveOrg} className="cursor-pointer rounded-full border border-coral bg-(--surface) px-4 py-2 text-[12.5px] font-bold text-[#D5493C] hover:bg-[#FFE7E4]">
              Leave organization
            </button>
            <button type="button" onClick={deleteOrg} className="cursor-pointer rounded-full border-none bg-[#FFE7E4] px-4 py-2 text-[12.5px] font-bold text-[#D5493C] hover:brightness-95">
              Delete organization
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
