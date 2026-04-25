import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getUserDashboardData } from "@/lib/data/user-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "pending"}
    </span>
  );
}

function ActivityCard({ title, items, emptyText, type }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-black text-slate-950">{title}</h2>

      {items.length > 0 ? (
        <div className="mt-5 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-slate-950">
                    {item.title || item.service_needed || `${type} request`}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.businesses?.business_name || "Business"} ·{" "}
                    {formatDate(item.created_at)}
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

export default async function UserDashboardPage({ searchParams }) {
  const params = await searchParams;
  const { user, profile, role } = await requireAuth([ROLES.REGULAR_USER]);

  const dashboardData = await getUserDashboardData(profile.id);

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <MessageBanner
          success={params?.success}
          warning={params?.warning}
          error={dashboardData.errors[0]}
        />

        <section className="rounded-3xl bg-slate-950 p-8 text-white shadow-sm">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
                Regular User Dashboard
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
                href="/directory"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950"
              >
                Search Businesses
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

        <section className="grid gap-5 md:grid-cols-3">
          <Link
            href="/user/reviews/new"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Review
            </p>

            <h2 className="mt-3 text-2xl font-black text-slate-950">
              Submit Review
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Share a customer experience for admin approval.
            </p>
          </Link>

          <Link
            href="/user/complaints/new"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">
              Complaint
            </p>

            <h2 className="mt-3 text-2xl font-black text-slate-950">
              File Complaint
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Submit a complaint for admin review and action.
            </p>
          </Link>

          <Link
            href="/user/quotes/new"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              Quote
            </p>

            <h2 className="mt-3 text-2xl font-black text-slate-950">
              Request Quote
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Ask a business owner for service pricing.
            </p>
          </Link>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <ActivityCard
            title="Recent Reviews"
            items={dashboardData.reviews}
            type="Review"
            emptyText="No reviews submitted yet."
          />

          <ActivityCard
            title="Recent Complaints"
            items={dashboardData.complaints}
            type="Complaint"
            emptyText="No complaints submitted yet."
          />

          <ActivityCard
            title="Recent Quote Requests"
            items={dashboardData.quotes}
            type="Quote"
            emptyText="No quote requests submitted yet."
          />
        </section>
      </div>
    </main>
  );
}