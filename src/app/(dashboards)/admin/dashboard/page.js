import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getAdminDashboardData } from "@/lib/data/admin-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";

function StatCard({ label, value }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <p className="text-sm font-bold text-slate-500">{label}</p>
      <p className="mt-2 text-4xl font-black text-slate-950">{value}</p>
    </div>
  );
}

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

export default async function AdminDashboardPage({ searchParams }) {
  const params = await searchParams;
  const { user, profile, role } = await requireAuth([
    ROLES.ADMIN,
    ROLES.SUPER_ADMIN,
  ]);

  const data = await getAdminDashboardData();

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <MessageBanner
          success={params?.success}
          error={params?.error || data.error}
        />

        <section className="rounded-3xl bg-slate-950 p-8 text-white shadow-sm">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
                Admin Dashboard
              </p>

              <h1 className="mt-4 break-words text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                Platform Control Center
              </h1>

              <p className="mt-3 text-slate-300">
                Logged in as {profile?.full_name || user.email}
              </p>

              <p className="mt-1 text-slate-300">
                Role: <strong>{role}</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/directory"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950"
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

        <section className="grid gap-5 md:grid-cols-5">
          <StatCard label="Users" value={data.profiles.length} />
          <StatCard label="Businesses" value={data.businesses.length} />
          <StatCard label="Reviews" value={data.reviews.length} />
          <StatCard label="Complaints" value={data.complaints.length} />
          <StatCard label="Quotes" value={data.quoteRequests.length} />
        </section>

        <section className="grid gap-5 md:grid-cols-4">
          <Link
            href="/admin/users"
            className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-black text-slate-950">Users</h2>
            <p className="mt-2 text-sm text-slate-600">
              Manage profiles and roles.
            </p>
          </Link>

          <Link
            href="/admin/businesses"
            className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-black text-slate-950">Businesses</h2>
            <p className="mt-2 text-sm text-slate-600">
              Approve, verify, rate, and review businesses.
            </p>
          </Link>

          <Link
            href="/admin/reviews"
            className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-black text-slate-950">Reviews</h2>
            <p className="mt-2 text-sm text-slate-600">
              Approve, reject, hide, or flag reviews.
            </p>
          </Link>

          <Link
            href="/admin/complaints"
            className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-black text-slate-950">Complaints</h2>
            <p className="mt-2 text-sm text-slate-600">
              Publish, resolve, reject, or close complaints.
            </p>
          </Link>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-950">
            Latest Businesses
          </h2>

          <div className="mt-6 space-y-4">
            {data.businesses.map((business) => (
              <div
                key={business.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4"
              >
                <div>
                  <p className="font-black text-slate-950">
                    {business.business_name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {business.slug || "No slug"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <StatusPill status={business.status} />
                  <StatusPill status={business.verification_status} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}