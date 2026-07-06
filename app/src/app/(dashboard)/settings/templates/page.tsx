"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { pill } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";

export default function OnboardingTemplatesPage() {
  const { state, newTpl, archiveTpl } = useApp();

  return (
    <div>
      <PageHeader
        icon="docs"
        accent="var(--trulu-blue)"
        title="Onboarding templates"
        subtitle="Define the documents each role must provide — licenses, certifications, ID. Templates attach automatically when you invite a new hire; expiry dates are tracked with automatic reminders."
        actions={<Button size="sm" onClick={newTpl}>New template</Button>}
      />

      <div className="mt-5 flex flex-col gap-3">
        {state.templates.map((t) => {
          const p = pill(t.archived ? "Archived" : "Active");
          return (
            <div key={t.id} className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]" style={{ opacity: t.archived ? 0.55 : 1 }}>
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-[15px] font-extrabold">{t.name}</div>
                <StatusPill label={t.archived ? "Archived" : "Active"} bg={p.bg} fg={p.fg} />
                <span className="text-xs text-(--grey-500)">{t.docs.length} document{t.docs.length === 1 ? "" : "s"}</span>
                <div className="ml-auto flex gap-2">
                  <Link href="/people/documents" className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
                    View documents
                  </Link>
                  <button type="button" onClick={() => archiveTpl(t.id)} className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue">
                    {t.archived ? "Restore" : "Archive"}
                  </button>
                </div>
              </div>
              <div className="mt-2.5 text-[13px] text-(--grey-500)">{t.docs.join(" · ")}</div>
              <div className="mt-2 text-xs text-(--grey-400)">Expiry tracking on · automatic reminders 30 / 7 days before</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
