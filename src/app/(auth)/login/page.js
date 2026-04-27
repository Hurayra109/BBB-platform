import Link from "next/link";
import { loginAction } from "./actions";
import { getSafeNextPath } from "@/lib/auth/safe-redirect";

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const error = params?.error;
  const success = params?.success;
  const next = getSafeNextPath(params?.next, "/dashboard");

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl bg-white text-slate-950 p-8 shadow-xl">
        <h1 className="text-2xl font-bold">Login</h1>

        <p className="mt-2 text-sm text-slate-600">
          Access your BBB-style trust platform dashboard.
        </p>

        {error ? (
          <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {success ? (
          <div className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        ) : null}

        <form action={loginAction} className="mt-6 space-y-4">
          <input type="hidden" name="next" value={next} />

          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-sm text-slate-600">
          No account?{" "}
          <Link
            href={`/signup?next=${encodeURIComponent(next)}`}
            className="font-semibold text-slate-950"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}
