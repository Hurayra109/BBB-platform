import Link from "next/link";

function formatRating(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) return "New";

  return number.toFixed(1);
}

function getBusinessAddress(business) {
  return [
    business.address_line_1,
    business.address_line_2,
    business.city_name,
    business.state_name,
    business.zip_code,
  ]
    .filter(Boolean)
    .join(", ");
}

export default function BusinessCard({ business }) {
  const name = business.business_name || "Unnamed Business";
  const slug = business.slug;
  const logoUrl =
    business.logo_url ||
    "https://pub-0bf3a3d277764941a8544e6da9a5a3c9.r2.dev/businesses/c21cff0d-745c-49f9-a66c-302704e7ba12/logo/e5335606-8bb5-4b5b-a2ed-a583e047e817.png";
  const isVerified = business.verification_status === "verified";
  const isAccredited = Boolean(business.is_accredited);
  const businessHref = slug ? `/business/${slug}` : "/directory";
  const quoteHref = slug ? `/business/${slug}?tab=quote` : "/directory";
  const contactLine =
    business.phone || business.email || "Contact available on profile";
  const address = getBusinessAddress(business);

  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link
        href={businessHref}
        aria-label={`View ${name}`}
        className="absolute inset-0 z-0"
      />

      <div className="pointer-events-none relative z-10 p-5">
        <h3 className="truncate text-xl font-black text-slate-950">{name}</h3>

        <p className="mt-1 text-sm font-semibold text-slate-600">
          {business.category_name || "General Business"}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {isVerified ? (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              Verified
            </span>
          ) : (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              Unverified
            </span>
          )}

          {isAccredited ? (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              Accredited
            </span>
          ) : null}
        </div>

        <p className="mt-5 text-sm font-black text-slate-950">
          TrustDirectory Rating:{" "}
          <span className="text-blue-700">
            {formatRating(business.admin_rating)}
          </span>
        </p>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`${name} logo`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-lg font-black text-slate-400">
                  {name.slice(0, 1).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm text-slate-600">{contactLine}</p>
              <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                {address || "Address available on profile"}
              </p>
            </div>
          </div>

          <Link
            href={quoteHref}
            className="pointer-events-auto relative z-10 inline-flex shrink-0 justify-center rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
