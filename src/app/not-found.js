import Link from "next/link";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <PublicHeader />

      <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-700">
          404
        </p>

        <h1 className="mt-4 text-4xl font-black text-slate-950 md:text-6xl">
          Page not found
        </h1>

        <p className="mt-5 max-w-xl text-slate-600">
          The page you are looking for does not exist or is not available in
          this demo.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white"
          >
            Go Home
          </Link>

          <Link
            href="/directory"
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700"
          >
            Search Directory
          </Link>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}