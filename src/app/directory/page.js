import Link from "next/link";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import BusinessCard from "@/components/public/BusinessCard";
import DirectorySearch from "@/components/public/DirectorySearch";
import {
  normalizeDirectorySearchParams,
  searchBusinesses,
} from "@/lib/data/public-directory";

export const dynamic = "force-dynamic";

function buildPageHref(values, nextPage) {
  const params = new URLSearchParams();

  Object.entries({
    search: values.search,
    location: values.location,
    category: values.category,
    state: values.state,
    city: values.city,
    zip: values.zip,
    verified: values.verified ? "true" : "",
    page: String(nextPage),
  }).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  return `/directory?${params.toString()}`;
}

export default async function DirectoryPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const values = normalizeDirectorySearchParams(resolvedSearchParams);

  const searchResult = await searchBusinesses(values);

  const businesses = searchResult.businesses;
  const hasPreviousPage = values.page > 1;
  const hasNextPage = businesses.length >= values.limit;

  return (
    <main className="min-h-screen bg-slate-50">
      <PublicHeader />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-700">
            Business Directory
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            Search trusted businesses
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Search by business name, category, state, city, zip code, and
            verification status.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <DirectorySearch values={values} />

        <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Search results
            </h2>

            <p className="mt-1 text-sm text-slate-600">
              Showing {businesses.length} result{businesses.length === 1 ? "" : "s"}
              {values.page > 1 ? ` on page ${values.page}` : ""}
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            Go to your dashboard
          </Link>
        </div>

        {searchResult.error ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-700">
            {searchResult.error}
          </div>
        ) : null}

        {businesses.length > 0 ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-1">
            {businesses.map((business) => (
              <BusinessCard
                key={business.business_id || business.id || business.slug}
                business={business}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h3 className="text-2xl font-black text-slate-950">
              No businesses found
            </h3>

            <p className="mt-3 text-slate-600">
              Try changing the keyword, category, state, city, or zip filter.
            </p>

            <Link
              href="/directory"
              className="mt-6 inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white"
            >
              Reset filters
            </Link>
          </div>
        )}

        <div className="mt-10 flex items-center justify-between">
          {hasPreviousPage ? (
            <Link
              href={buildPageHref(values, values.page - 1)}
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Previous
            </Link>
          ) : (
            <span />
          )}

          {hasNextPage ? (
            <Link
              href={buildPageHref(values, values.page + 1)}
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
            >
              Next
            </Link>
          ) : null}
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
