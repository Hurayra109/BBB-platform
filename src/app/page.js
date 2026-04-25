import Link from "next/link";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <PublicHeader />

      <section
        className="relative overflow-hidden bg-slate-950 text-white"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1663134216015-3e2b7a4aba15?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fHJvb2Zpbmd8ZW58MHx8MHx8fDA%3D')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-blue-300">
              BBB-style Trust Directory
            </p>

            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
              Find businesses you can trust.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Search verified businesses, view public reviews, check complaint
              history, and request quotes from business owners.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/directory"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950"
              >
                Browse Directory
              </Link>

              <Link
                href="/signup"
                className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
              Search
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-950">
              Find a trusted business
            </h2>
          </div>

          <form action="/directory" className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
            <div>
              <label className="text-sm font-bold text-slate-700">
                Find businesses or category
              </label>

              <input
                name="search"
                placeholder="Business name, service, or category"
                className="mt-2 min-h-14 w-full rounded-xl border border-slate-300 px-4 text-slate-950 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Location
              </label>

              <input
                name="location"
                placeholder="City, state, or zip"
                className="mt-2 min-h-14 w-full rounded-xl border border-slate-300 px-4 text-slate-950 outline-none focus:border-blue-700"
              />
            </div>

            <button
              type="submit"
              className="min-h-14 self-end rounded-xl bg-blue-700 px-8 font-bold text-white hover:bg-blue-800"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
} 
