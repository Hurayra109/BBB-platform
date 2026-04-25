import Link from "next/link";

export default function PublicHeader() {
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

          <Link href="/dashboard" className="hover:text-slate-950">
            Dashboard
          </Link>

          <Link href="/login" className="hover:text-slate-950">
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-xl bg-slate-950 px-4 py-2.5 text-white hover:bg-slate-800"
          >
            Create Account
          </Link>
        </nav>

        <Link
          href="/directory"
          className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white md:hidden"
        >
          Search
        </Link>
      </div>
    </header>
  );
}