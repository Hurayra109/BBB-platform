import Link from "next/link";

export default function DirectorySearch({ values }) {
  return (
    <form
      action="/directory"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Find businesses or category
          </label>

          <input
            name="search"
            defaultValue={values.search || ""}
            placeholder="Business name, service, or category"
            className="mt-2 min-h-14 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Location
          </label>

          <input
            name="location"
            defaultValue={values.location || ""}
            placeholder="City, state, or zip"
            className="mt-2 min-h-14 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none focus:border-blue-700"
          />
        </div>

        <button
          type="submit"
          className="min-h-14 self-end rounded-xl bg-blue-700 px-8 text-sm font-bold text-white hover:bg-blue-800"
        >
          Search
        </button>
      </div>

      <Link
        href="/directory"
        className="mt-4 inline-flex rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
      >
        Reset
      </Link>
    </form>
  );
}
