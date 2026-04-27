import Link from "next/link";
import { getCurrentUserWithProfile } from "@/lib/auth/get-current-user";

function getInitials(nameOrEmail) {
  const value = String(nameOrEmail || "").trim();

  if (!value) {
    return "U";
  }

  const [first = "", second = ""] = value
    .replace(/@.*$/, "")
    .split(/\s|[._-]/)
    .filter(Boolean);

  return `${first[0] || ""}${second[0] || ""}`.toUpperCase() || "U";
}

function AccountMenu({ email, fullName }) {
  const displayName = fullName || email || "Profile";
  const initials = getInitials(displayName);

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-black text-white">
          {initials}
        </span>
        <span className="hidden max-w-36 truncate text-sm font-bold sm:block">
          {displayName}
        </span>
      </summary>

      <div className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 text-sm shadow-xl">
        <Link
          href="/dashboard"
          className="block px-4 py-2.5 font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950"
        >
          Dashboard
        </Link>

        <Link
          href="/auth/signout"
          className="block px-4 py-2.5 font-semibold text-red-700 hover:bg-red-50"
        >
          Logout
        </Link>
      </div>
    </details>
  );
}

export default async function PublicHeader() {
  const { user, profile } = await getCurrentUserWithProfile();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-lg font-black text-white">
            T
          </div>

          <div>
            <p className="text-base font-black text-slate-950">
              TrustDirectory
            </p>
            <p className="text-xs text-slate-500">
              BBB-style demo
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <Link href="/directory" className="hover:text-slate-950">
            Directory
          </Link>

          {user ? (
            <AccountMenu email={user.email} fullName={profile?.full_name} />
          ) : (
            <>
              <Link href="/login" className="hover:text-slate-950">
                Login
              </Link>

              <Link
                href="/signup"
                className="rounded-xl bg-slate-950 px-4 py-2.5 text-white hover:bg-slate-800"
              >
                Create Account
              </Link>
            </>
          )}
        </nav>

        <div className="md:hidden">
          {user ? (
            <AccountMenu email={user.email} fullName={profile?.full_name} />
          ) : (
            <Link
              href="/login"
              className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
