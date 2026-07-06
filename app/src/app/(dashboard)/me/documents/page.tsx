"use client";

import { useApp } from "@/lib/store";
import { ORG_NAME } from "@/lib/mockData";
import { myDocsFor } from "@/lib/selectors";
import { PageHeader } from "@/components/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";

export default function MyDocumentsPage() {
  const { state, me, uploadDoc } = useApp();
  const docs = myDocsFor(state, me.id);

  return (
    <div>
      <PageHeader icon="docs" accent="var(--purple)" title="My documents" subtitle={`Everything ${ORG_NAME} needs from you, tracked in one place.`} />

      <div className="mt-5 overflow-hidden rounded-[18px] border border-(--border-subtle) bg-(--surface) shadow-[var(--shadow-sm)]">
        {docs.length === 0 && <EmptyState title="Nothing to upload" body="Your onboarding checklist is clear." />}
        {docs.map((d) => (
          <div key={d.id} className="flex flex-wrap items-center gap-3 border-t border-(--grey-100) px-5 py-3.5 first:border-t-0">
            <span className="text-[13.5px] font-bold">{d.tpl}</span>
            <span className="text-xs text-(--grey-500)">{d.expiryLabel}</span>
            <span className="ml-auto"><StatusPill label={d.status} bg={d.pillBg} fg={d.pillFg} dot /></span>
            {d.canUpload && <Button size="sm" onClick={() => uploadDoc(d.id)}>Upload</Button>}
          </div>
        ))}
      </div>
    </div>
  );
}
