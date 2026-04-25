import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getOwnerDashboardData } from "@/lib/data/owner-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

function ActivityList({ title, items, emptyText }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-black text-slate-950">{title}</h2>

      {items.length > 0 ? (
        <div className="mt-5 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-slate-950">
                    {item.title || item.service_needed || "Request"}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.businesses?.business_name || "Business"}
                  </p>
                </div>

                <StatusPill status={item.status} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-slate-600">{emptyText}</p>
      )}
    </section>
  );
}

export default async function OwnerDashboardPage({ searchParams }) {
  const params = await searchParams;
  const { user, profile, role } = await requireAuth([ROLES.BUSINESS_OWNER]);

  const data = await getOwnerDashboardData(profile.id);

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <MessageBanner
          success={params?.success}
          warning={params?.warning}
          error={params?.error || data.error}
        />

        <section className="rounded-3xl bg-slate-950 p-8 text-white shadow-sm">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
                Business Owner Dashboard
              </p>

              <h1 className="mt-4 break-words text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                Welcome, {profile?.full_name || user.email}
              </h1>

              <p className="mt-3 text-slate-300">
                Role: <strong>{role}</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/owner/businesses/new"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950"
              >
                Add Business
              </Link>

              <Link
                href="/directory"
                className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Public Directory
              </Link>

              <Link
                href="/auth/signout"
                className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Sign out
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-4">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Businesses</p>
            <p className="mt-2 text-4xl font-black text-slate-950">
              {data.businesses.length}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Reviews</p>
            <p className="mt-2 text-4xl font-black text-slate-950">
              {data.reviews.length}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Complaints</p>
            <p className="mt-2 text-4xl font-black text-slate-950">
              {data.complaints.length}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Quote Requests</p>
            <p className="mt-2 text-4xl font-black text-slate-950">
              {data.quoteRequests.length}
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Your Businesses
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                Create, edit, upload logo/cover, manage contacts, hours, and view activity.
              </p>
            </div>

            <Link
              href="/owner/businesses/new"
              className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
            >
              Create Business
            </Link>
          </div>

          {data.businesses.length > 0 ? (
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {data.businesses.map((business) => (
                <Link
                  key={business.id}
                  href={`/owner/businesses/${business.id}`}
                  className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-black text-slate-950">
                        {business.business_name}
                      </h3>

                      <p className="mt-2 text-sm text-slate-600">
                        {business.city_id ? "Business profile" : "Location not completed"}
                      </p>
                    </div>

                    <StatusPill status={business.status} />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-lg font-black">
                        {business.review_count || 0}
                      </p>
                      <p className="text-xs text-slate-500">Reviews</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-lg font-black">
                        {business.complaint_count || 0}
                      </p>
                      <p className="text-xs text-slate-500">Complaints</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-lg font-black">
                        {business.trust_score || "—"}
                      </p>
                      <p className="text-xs text-slate-500">Trust</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-300 p-10 text-center">
              <h3 className="text-xl font-black text-slate-950">
                No business profile yet
              </h3>

              <p className="mt-2 text-slate-600">
                Create your first business profile for admin review.
              </p>

              <Link
                href="/owner/businesses/new"
                className="mt-6 inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white"
              >
                Add Business
              </Link>
            </div>
          )}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <ActivityList
            title="Latest Reviews"
            items={data.reviews}
            emptyText="No reviews yet."
          />

          <ActivityList
            title="Latest Complaints"
            items={data.complaints}
            emptyText="No complaints yet."
          />

          <ActivityList
            title="Latest Quote Requests"
            items={data.quoteRequests}
            emptyText="No quote requests yet."
          />
        </section>
      </div>
    </main>
  );
}