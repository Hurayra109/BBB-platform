"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDashboardRoutesForRole } from "@/lib/navigation/routes";

export default function DashboardNav({ role, email, fullName }) {
  const pathname = usePathname();
  const routes = getDashboardRoutesForRole(role);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-lg font-black text-white">
              T
            </div>

            <div>
              <p className="text-sm font-black text-slate-950">
                TrustDirectory
              </p>
              <p className="text-xs text-slate-500">
                {fullName || email || "Dashboard"}
              </p>
            </div>
          </Link>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600 lg:hidden">
            {role}
          </span>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {routes.map((route) => {
            const isActive =
              pathname === route.href || pathname.startsWith(`${route.href}/`);

            return (
              <Link
                key={route.href}
                href={route.href}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  isActive
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {route.label}
              </Link>
            );
          })}

          <Link
            href="/directory"
            className="shrink-0 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-100"
          >
            Public Directory
          </Link>

          <Link
            href="/auth/signout"
            className="shrink-0 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100"
          >
            Sign out
          </Link>
        </nav>
      </div>
    </header>
  );
}