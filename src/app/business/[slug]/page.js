import Link from "next/link";
import { notFound } from "next/navigation";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import BusinessProfileTabs from "@/components/public/BusinessProfileTabs";
import { getBusinessPublicDetails } from "@/lib/data/public-directory";

export const dynamic = "force-dynamic";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function formatRating(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) return "New";

  return number.toFixed(1);
}

function getPrimaryMedia(media, purpose) {
  return (
    media.find((item) => item.purpose === purpose && item.is_primary) ||
    media.find((item) => item.purpose === purpose)
  );
}

function formatTime(value) {
  if (!value) return "";

  return String(value).slice(0, 5);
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

export default async function BusinessDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const { business, hours, contacts, media, reviews, complaints, error } =
    await getBusinessPublicDetails(slug);

  if (error || !business) {
    notFound();
  }

  const name = business.business_name || "Business Profile";
  const logo = getPrimaryMedia(media, "business_logo");
  const cover = getPrimaryMedia(media, "business_cover");
  const address = getBusinessAddress(business);

  const isVerified = business.verification_status === "verified";
  const isAccredited = Boolean(business.is_accredited);

  return (
    <main className="min-h-screen bg-slate-50">
      <PublicHeader />

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <Link
            href="/directory"
            className="text-sm font-bold text-blue-200 hover:text-white"
          >
            ← Back to directory
          </Link>

          <div className="mt-8 overflow-hidden rounded-[2rem] bg-white text-slate-950 shadow-2xl">
            <div className="h-56 bg-slate-200">
              {cover?.public_url ? (
                <img
                  src={cover.public_url}
                  alt={`${name} cover`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-800 to-slate-950 text-white">
                  <p className="text-3xl font-black">Business Profile</p>
                </div>
              )}
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-5">
                  <div className="-mt-16 flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-slate-100 shadow-lg">
                    {logo?.public_url || business.logo_url ? (
                      <img
                        src={logo?.public_url || business.logo_url}
                        alt={`${name} logo`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-black text-slate-400">
                        {name.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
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

                    <h1 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">
                      {name}
                    </h1>

                    <p className="mt-3 text-slate-600">
                      {business.category_name || "General Business"}
                      {address ? ` · ${address}` : ""}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 md:w-[360px]">
                  <div className="rounded-2xl bg-slate-50 p-4 text-center">
                    <p className="text-2xl font-black">
                      {formatRating(business.review_average_rating)}
                    </p>
                    <p className="text-xs text-slate-500">Rating</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4 text-center">
                    <p className="text-2xl font-black">
                      {business.review_count || 0}
                    </p>
                    <p className="text-xs text-slate-500">Reviews</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4 text-center">
                    <p className="text-2xl font-black">
                      {business.complaint_count || 0}
                    </p>
                    <p className="text-xs text-slate-500">Complaints</p>
                  </div>
                </div>
              </div>

              <p className="mt-8 max-w-4xl text-base leading-8 text-slate-700">
                {business.short_description ||
                  business.description ||
                  "This business profile includes trust information, public reviews, complaints, contact details, and quote options."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <BusinessProfileTabs
            businessId={business.business_id || business.id}
            reviews={reviews}
            complaints={complaints}
          />
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-950">
              Contact Information
            </h2>

            <div className="mt-5 space-y-3 text-sm text-slate-700">
              {business.phone ? (
                <p>
                  <strong>Phone:</strong> {business.phone}
                </p>
              ) : null}

              {business.email ? (
                <p>
                  <strong>Email:</strong> {business.email}
                </p>
              ) : null}

              {business.website_url ? (
                <p>
                  <strong>Website:</strong>{" "}
                  <a
                    href={business.website_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-blue-700"
                  >
                    Visit website
                  </a>
                </p>
              ) : null}

              {address ? (
                <p>
                  <strong>Address:</strong> {address}
                </p>
              ) : null}

              {business.years_in_business ? (
                <p>
                  <strong>Years in business:</strong>{" "}
                  {business.years_in_business}
                </p>
              ) : null}

              {business.entity_type ? (
                <p>
                  <strong>Entity type:</strong> {business.entity_type}
                </p>
              ) : null}
            </div>

            {contacts.length > 0 ? (
              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm font-black text-slate-950">
                  Public Contacts
                </p>

                <div className="mt-3 space-y-4">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="text-sm text-slate-700">
                      <p className="font-bold">
                        {contact.full_name || contact.contact_type}
                      </p>

                      {contact.title ? <p>{contact.title}</p> : null}
                      {contact.email ? <p>{contact.email}</p> : null}
                      {contact.phone ? <p>{contact.phone}</p> : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-950">
              Business Hours
            </h2>

            {hours.length > 0 ? (
              <div className="mt-5 space-y-3">
                {hours.map((item) => (
                  <div
                    key={item.id || item.day_of_week}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="font-semibold text-slate-700">
                      {DAY_NAMES[item.day_of_week] || `Day ${item.day_of_week}`}
                    </span>

                    <span className="text-slate-600">
                      {item.is_closed
                        ? "Closed"
                        : item.is_24_hours
                          ? "24 hours"
                          : `${formatTime(item.opens_at)} - ${formatTime(
                              item.closes_at
                            )}`}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-600">
                No business hours have been added yet.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-950">
              Trust Summary
            </h2>

            <div className="mt-5 space-y-3 text-sm text-slate-700">
              <p>
                <strong>Verification:</strong>{" "}
                {business.verification_status || "unverified"}
              </p>

              <p>
                <strong>Admin rating:</strong>{" "}
                {business.admin_rating || "Not rated"}
              </p>

              <p>
                <strong>Trust score:</strong>{" "}
                {business.trust_score || "Not scored"}
              </p>

              <p>
                <strong>Resolved complaints:</strong>{" "}
                {business.resolved_complaint_count || 0}
              </p>
            </div>
          </div>
        </aside>
      </section>

      <PublicFooter />
    </main>
  );
}
