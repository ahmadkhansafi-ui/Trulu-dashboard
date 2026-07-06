"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useApp } from "@/lib/store";
import { ORG_NAME } from "@/lib/mockData";
import { ADMIN_NAV, EMPLOYEE_NAV, crumbsFor } from "@/lib/nav";
import { Icon } from "./icons";
import { BgLayer } from "./BgLayer";
import { ToastStack } from "./ui/ToastStack";
import { fullName } from "@/lib/format";

export function Shell({ children }: { children: ReactNode }) {
  const { state, me, isAdmin, toggleRole, setTheme } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [userMenu, setUserMenu] = useState(false);
  const [orgMenu, setOrgMenu] = useState(false);

  const nav = isAdmin ? ADMIN_NAV : EMPLOYEE_NAV;
  const profileMatch = pathname.match(/^\/people\/employees\/([^/]+)/);
  const profileEmp = profileMatch ? state.employees.find((e) => e.id === profileMatch[1]) : undefined;
  const crumbs = crumbsFor(pathname, profileEmp ? fullName(profileEmp) : undefined);

  const roleLabel = isAdmin ? "Admin" : "You";
  const roleTag = isAdmin ? "Admin view" : "Employee view";

  return (
    <div className="relative flex min-h-screen bg-(--app-bg) font-body text-[14px] text-(--ink) antialiased">
      <BgLayer />

      <aside className="fixed left-0 top-0 bottom-0 z-40 flex w-[252px] flex-col border-r border-(--border-subtle) bg-(--surface)">
        <div className="px-[22px] pb-3 pt-5">
          {state.theme === "dark" ? (
            <Image src="/assets/trulu-logo-white.png" alt="Trulu" width={534} height={208} style={{ height: 38, width: "auto" }} priority />
          ) : (
            <Image src="/assets/trulu-logo.png" alt="Trulu" width={534} height={208} style={{ height: 38, width: "auto" }} priority />
          )}
        </div>

        <div className="relative px-3.5 pb-2.5">
          <button
            type="button"
            onClick={() => { setOrgMenu((v) => !v); setUserMenu(false); }}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-(--border-subtle) bg-(--surface) px-2.5 py-2.5 text-left hover:bg-(--grey-100)"
          >
            <div className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[9px] text-[14px] font-extrabold text-white" style={{ background: "var(--grad-brand)" }}>
              {ORG_NAME.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-bold">{ORG_NAME}</div>
              <div className="text-[11.5px] text-(--grey-500)">{state.employees.length} people</div>
            </div>
            <span className="text-[11px] text-(--grey-400)">▾</span>
          </button>
          {orgMenu && (
            <div className="absolute left-3.5 right-3.5 top-[56px] z-50 rounded-[14px] border border-(--border-subtle) bg-(--surface) p-1.5 shadow-[var(--shadow-md)]" style={{ animation: "popIn .16s var(--ease-out)" }}>
              <div className="flex items-center gap-2 rounded-[9px] bg-(--blue-50) px-2.5 py-2 text-[13px] font-bold text-trulu-blue">
                {ORG_NAME}
                <span className="ml-auto">✓</span>
              </div>
              <button
                type="button"
                onClick={() => setOrgMenu(false)}
                className="w-full cursor-pointer rounded-[9px] px-2.5 py-2 text-left text-[13px] text-(--grey-500) hover:bg-(--grey-100)"
              >
                + Create organization
              </button>
            </div>
          )}
        </div>

        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3.5 py-1">
          {nav.map((section) => {
            const active = isAdmin
              ? pathname.startsWith(section.href.split("/").slice(0, 2).join("/")) ||
                (section.children?.some((c) => pathname.startsWith(c.href)) ?? false) ||
                pathname.startsWith("/people/employees/") && section.href === "/people/employees"
              : pathname === section.href;
            return (
              <div key={section.href}>
                <Link
                  href={section.href}
                  className="flex items-center gap-2.5 whitespace-nowrap rounded-[10px] px-3 py-2 text-[14px] hover:bg-(--grey-100)"
                  style={{
                    fontWeight: active ? 800 : 600,
                    color: active ? "var(--blue-700)" : "var(--ink-soft)",
                    background: active ? "var(--blue-100)" : "transparent",
                  }}
                >
                  <span className="flex h-[19px] w-[19px] flex-none items-center justify-center" style={{ color: active ? "#1374A2" : "#9AA3AD" }}>
                    <Icon name={section.icon} size={19} />
                  </span>
                  {section.label}
                </Link>
                {active && section.children && (
                  <div className="mb-1.5 mt-0.5 flex flex-col gap-px pl-3">
                    {section.children.map((c) => {
                      const childActive = pathname === c.href || (c.href === "/people/employees" && pathname.startsWith("/people/employees/"));
                      return (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="border-l-2 px-3 py-[7px] text-[13.5px] hover:text-trulu-blue"
                          style={{
                            borderColor: childActive ? "var(--trulu-blue)" : "var(--grey-200)",
                            color: childActive ? "var(--trulu-blue)" : "var(--grey-500)",
                            fontWeight: childActive ? 700 : 600,
                          }}
                        >
                          {c.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="relative border-t border-(--border-subtle) p-3.5">
          {userMenu && (
            <div className="absolute bottom-[72px] left-3.5 right-3.5 z-50 rounded-[14px] border border-(--border-subtle) bg-(--surface) p-1.5 shadow-[var(--shadow-md)]" style={{ animation: "popIn .16s var(--ease-out)" }}>
              <button
                type="button"
                onClick={() => { toggleRole(); setUserMenu(false); router.push(isAdmin ? "/me/profile" : "/home"); }}
                className="w-full cursor-pointer rounded-[9px] px-2.5 py-2 text-left text-[13px] font-bold text-trulu-blue hover:bg-(--blue-50)"
              >
                {isAdmin ? "View as employee" : "Back to admin view"}
              </button>
              <div className="px-2.5 pb-1 pt-2 text-[10.5px] font-extrabold uppercase tracking-[.07em] text-(--grey-400)">Appearance</div>
              <div className="mx-1.5 mb-1 mt-0 flex gap-0.5 rounded-[10px] bg-(--grey-100) p-0.5">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[12.5px] font-bold"
                  style={{
                    background: state.theme === "light" ? "var(--surface)" : "transparent",
                    color: state.theme === "light" ? "var(--ink)" : "var(--grey-500)",
                    boxShadow: state.theme === "light" ? "var(--shadow-sm)" : "none",
                  }}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[12.5px] font-bold"
                  style={{
                    background: state.theme === "dark" ? "var(--ink)" : "transparent",
                    color: state.theme === "dark" ? "#fff" : "var(--grey-500)",
                    boxShadow: state.theme === "dark" ? "var(--shadow-sm)" : "none",
                  }}
                >
                  Dark
                </button>
              </div>
              <Link
                href={isAdmin ? "/settings/profile" : "/me/settings"}
                onClick={() => setUserMenu(false)}
                className="block rounded-[9px] px-2.5 py-2 text-[13px] text-(--ink-soft) hover:bg-(--grey-100)"
              >
                Settings
              </Link>
              <button
                type="button"
                onClick={() => setUserMenu(false)}
                className="w-full cursor-pointer rounded-[9px] px-2.5 py-2 text-left text-[13px] text-(--ink-soft) hover:bg-(--grey-100)"
              >
                Sign out
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => { setUserMenu((v) => !v); setOrgMenu(false); }}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left hover:bg-(--grey-100)"
          >
            <div className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full text-[13px] font-extrabold text-white" style={{ background: me.color }}>
              {me.first.charAt(0)}{me.last.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-bold">{fullName(me)}</div>
              <div className="truncate text-[11px] text-(--grey-500)">{me.workEmail}</div>
            </div>
            <span className="flex-none whitespace-nowrap rounded-full bg-(--blue-50) px-2 py-1 text-[10px] font-extrabold uppercase tracking-[.06em] text-trulu-blue">
              {roleLabel}
            </span>
          </button>
        </div>
      </aside>

      <main className="relative z-[1] ml-[252px] flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-30 flex h-[54px] items-center gap-2 border-b border-(--border-subtle) bg-(--surface) px-8">
          {crumbs.map((cr, i) => (
            <span key={i} className="flex items-center gap-2 text-[13px]">
              {i > 0 && <span className="text-(--grey-300)">/</span>}
              {cr.href ? (
                <Link href={cr.href} className="font-semibold text-(--grey-500) hover:text-trulu-blue">
                  {cr.label}
                </Link>
              ) : (
                <span className="font-bold">{cr.label}</span>
              )}
            </span>
          ))}
          <span
            className="ml-auto flex-none whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[.06em]"
            style={{
              color: isAdmin ? "var(--trulu-blue)" : "#0F9578",
              background: isAdmin ? "var(--blue-50)" : "#DCF5EE",
            }}
          >
            {roleTag}
          </span>
        </div>

        <div className="mx-auto w-full max-w-[1180px] px-8 pb-24 pt-6">{children}</div>
      </main>

      <ToastStack />
    </div>
  );
}
