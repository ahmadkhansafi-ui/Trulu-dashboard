"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { ORG_NAME } from "@/lib/mockData";
import { activeNudges, celebrations, homeGreeting, homeTasks, homeTodayLong, upcomingOff } from "@/lib/selectors";
import { Avatar } from "@/components/ui/Card";
import { HeroConfetti } from "@/components/HeroConfetti";

export default function HomePage() {
  const { state, me, dismissNudge, syncCal } = useApp();
  const nudges = activeNudges(state);
  const tasks = homeTasks(state);
  const upcoming = upcomingOff(state);
  const celebs = celebrations(state);

  return (
    <div>
      <div className="relative overflow-hidden rounded-[24px] p-7" style={{ background: "var(--grad-brand)", boxShadow: "var(--shadow-md)" }}>
        <HeroConfetti />
        <div className="relative">
          <div className="text-xs font-extrabold uppercase tracking-[.09em] text-white/80">{homeTodayLong()}</div>
          <h1 className="my-1.5 font-display text-[32px] font-extrabold tracking-[-0.025em] text-white">
            {homeGreeting()}, {me.first}.
          </h1>
          <div className="text-[14.5px] text-white/90">Here&apos;s what&apos;s happening at {ORG_NAME} today.</div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3.5">
        {nudges.map((nd) => (
          <div
            key={nd.id}
            className="relative rounded-[18px] border-t-[3px] border-(--border-subtle) bg-(--surface) p-[18px] pb-4 shadow-[var(--shadow-sm)] transition-transform hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
            style={{ borderTopColor: nd.color }}
          >
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => dismissNudge(nd.id)}
              className="absolute right-3 top-2.5 cursor-pointer border-none bg-transparent p-1 text-[15px] text-(--grey-400) hover:text-(--ink)"
            >
              ×
            </button>
            <div
              className="mb-3 flex h-[34px] w-[34px] items-center justify-center rounded-[11px] text-[16px] font-extrabold"
              style={{ background: `color-mix(in srgb, ${nd.color} 16%, var(--surface))`, color: nd.color }}
            >
              {nd.glyph}
            </div>
            <div className="text-[15px] font-extrabold tracking-[-0.01em]">{nd.title}</div>
            <div className="my-1.5 text-[13px] leading-[1.5] text-(--grey-500)">{nd.desc}</div>
            <Link href={routeFor(nd.route)} className="inline-flex items-center gap-1.5 text-[13.5px] font-bold" style={{ color: nd.color }}>
              {nd.cta} →
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-4.5 grid grid-cols-[minmax(0,1fr)_340px] items-start gap-4.5 max-lg:grid-cols-1">
        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3.5 flex items-center gap-2.5">
            <div className="text-[16px] font-extrabold tracking-[-0.01em]">Pending tasks</div>
            {tasks.length > 0 && (
              <span className="rounded-full bg-(--blue-50) px-2.5 py-1 text-[11.5px] font-extrabold text-trulu-blue">{tasks.length}</span>
            )}
          </div>
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 py-8 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-extrabold" style={{ background: "#DCF5EE", color: "#0F9578" }}>
                ✓
              </div>
              <div className="text-[15px] font-extrabold">All caught up.</div>
              <div className="text-[13px] text-(--grey-500)">Nothing needs your review right now. Nice.</div>
            </div>
          ) : (
            <div className="flex flex-col">
              {tasks.map((t, i) => (
                <div key={i} className="flex items-center gap-3 border-t border-(--grey-100) py-3.5 first:border-t-0">
                  <span className="h-2 w-2 flex-none rounded-full" style={{ background: t.color }} />
                  <span className="flex-1 text-[13.5px] font-semibold">{t.label}</span>
                  <Link href={t.route} className="rounded-full border border-(--border-strong) bg-(--surface) px-3.5 py-1.5 text-[12.5px] font-bold text-trulu-blue hover:border-trulu-blue hover:bg-(--blue-50)">
                    {t.cta}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[18px] border border-(--border-subtle) bg-(--surface) p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="text-[16px] font-extrabold tracking-[-0.01em]">Upcoming</div>
            <button
              type="button"
              onClick={syncCal}
              className="cursor-pointer rounded-full border border-(--border-strong) bg-(--surface) px-3 py-1.5 text-xs font-bold text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue"
            >
              Sync calendar
            </button>
          </div>
          <div className="mb-2 mt-1 text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Time off</div>
          <div className="flex flex-col">
            {upcoming.length === 0 && <div className="py-2 text-[13px] text-(--grey-500)">Nothing scheduled.</div>}
            {upcoming.map((u, i) => (
              <div key={i} className="flex items-center gap-2.5 border-t border-(--grey-100) py-2.5 first:border-t-0">
                <Avatar color={u.color} initials={u.initials} size={28} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">{u.name}</div>
                  <div className="text-xs text-(--grey-500)">{u.range}</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ background: u.pillBg, color: u.pillFg }}>
                  {u.status}
                </span>
              </div>
            ))}
          </div>
          <div className="mb-2 mt-4 text-[10.5px] font-extrabold uppercase tracking-[.08em] text-(--grey-400)">Celebrations</div>
          <div className="flex flex-col">
            {celebs.length === 0 && <div className="py-2 text-[13px] text-(--grey-500)">Nothing in the next 60 days.</div>}
            {celebs.map((c, i) => (
              <div key={i} className="flex items-center gap-2.5 border-t border-(--grey-100) py-2.5 first:border-t-0">
                <Avatar color={c.color} initials={c.initials} size={28} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">{c.name}</div>
                  <div className="text-xs text-(--grey-500)">{c.label}</div>
                </div>
                <span className="text-xs font-bold text-(--ink-soft)">{c.dateLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function routeFor(oldRoute: string): string {
  const map: Record<string, string> = {
    "payroll.run": "/payroll/run",
    "people.documents": "/people/documents",
    "people.employees": "/people/employees",
  };
  return map[oldRoute] ?? "/home";
}
