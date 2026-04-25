"use client";

import Link from "next/link";

export default function GlobalErrorPage({ error, reset }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="max-w-xl rounded-3xl bg-white p-8 text-slate-950 shadow-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-700">
          Application Error
        </p>

        <h1 className="mt-4 text-3xl font-black">
          Something went wrong
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-600">
          The app hit an unexpected error. This page keeps the demo clean
          instead of showing a raw crash screen.
        </p>

        {error?.message ? (
          <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
            {error.message}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={reset}
            className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white"
          >
            Try Again
          </button>

          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700"
          >
            Go Dashboard
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700"
          >
            Go Home
          </Link>
        </div>
      </section>
    </main>
  );
}