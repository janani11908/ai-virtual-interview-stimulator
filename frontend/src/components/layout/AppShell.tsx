"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  ChevronDown,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getInitials } from "@/lib/utils";
import { Sidebar } from "@/components/layout/Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  function signOut() {
    logout();
    router.replace("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <Link href="/dashboard" className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-700 text-white">
            <BrainCircuit size={22} />
          </span>
          <span className="text-lg font-bold tracking-tight text-navy-950">Interviewly</span>
        </Link>
        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
          <Sidebar pathname={pathname} />
        </div>
        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-gradient-to-br from-navy-950 to-brand-900 p-4 text-white">
            <div className="mb-3 grid size-9 place-items-center rounded-xl bg-white/10">
              <BarChart3 size={18} />
            </div>
            <p className="text-sm font-semibold">Small steps, real progress</p>
            <p className="mt-1 text-xs leading-5 text-blue-100/75">Practice regularly and build confidence one answer at a time.</p>
            <Link href="/interview/setup" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline">
              Start practicing <Activity size={13} />
            </Link>
          </div>
          <button onClick={signOut} className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
            <div className="lg:hidden">
              <Link href="/dashboard" className="flex items-center gap-2 font-bold text-navy-950">
                <BrainCircuit size={21} className="text-brand-700" /> Interviewly
              </Link>
            </div>
            <div className="hidden lg:block">
              <p className="text-xs text-slate-400">Workspace <span className="mx-1.5">/</span> <span className="font-medium capitalize text-slate-600">{pathname.split("/").filter(Boolean).slice(-1)[0]?.replaceAll("-", " ") || "overview"}</span></p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
              <p className="text-xs text-slate-400">Candidate</p>
            </div>
            <Link href="/profile" aria-label="Open profile" className="grid size-10 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
              {getInitials(user?.name ?? "U")}
            </Link>
            <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
          </div>
        </header>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 bg-navy-950/30 lg:hidden" onClick={() => setMobileOpen(false)}>
            <div className="w-[min(20rem,85vw)] bg-white p-5 shadow-xl" onClick={(event) => event.stopPropagation()}>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-bold text-navy-950">Menu</span>
                <button aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={19} /></button>
              </div>
              <Sidebar pathname={pathname} onNavigate={() => setMobileOpen(false)} />
              <button onClick={signOut} className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                <LogOut size={18} /> Sign out
              </button>
            </div>
          </div>
        )}
        <main className="mx-auto w-full max-w-[1440px] px-5 py-7 sm:px-8 sm:py-9">{children}</main>
      </div>
    </div>
  );
}
