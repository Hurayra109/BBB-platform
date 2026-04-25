import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getAdminBusinesses } from "@/lib/data/admin-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import {
  approveBusinessAction,
  rejectBusinessAction,
  verifyBusinessAction,
  unverifyBusinessAction,
} from "../actions";

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

export default async function AdminBusinessesPage({ searchParams }) {
  const params = await searchParams;

  await requireAuth([ROLES.ADMIN, ROLES.SUPER_ADMIN]);

  const { businesses, error } = await getAdminBusinesses();

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Link
          href="/admin/dashboard"
          className="text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          ← Back to admin dashboard
        </Link>

        <MessageBanner success={params?.success} error={params?.error || error} />

        <section className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
            Businesses
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Manage business verification
          </h1>

          <p className="mt-3 text-slate-600">
            Approve, reject, verify, unverify, and set admin rating/trust score.
          </p>

          <div className="mt-8 grid gap-6">
            {businesses.map((business) => (
              <article
                key={business.id}
                className="rounded-3xl border border-slate-200 p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <StatusPill status={business.status} />
                      <StatusPill status={business.verification_status} />
                      {business.is_accredited ? (
                        <StatusPill status="accredited" />
                      ) : null}
                    </div>

                    <h2 className="mt-3 text-2xl font-black text-slate-950">
                      {business.business_name}
                    </h2>

                    <p className="mt-2 text-sm text-slate-600">
                      Owner: {business.profiles?.full_name || "Unknown"} ·{" "}
                      {business.profiles?.email || "No email"}
                    </p>

                    <p className="mt-2 text-sm text-slate-600">
                      Public URL:{" "}
                      {business.slug ? (
                        <Link
                          href={`/business/${business.slug}`}
                          className="font-bold text-blue-700"
                        >
                          /business/{business.slug}
                        </Link>
                      ) : (
                        "No slug"
                      )}
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-4">
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-sm text-slate-500">Admin Rating</p>
                        <p className="text-xl font-black">
                          {business.admin_rating || "—"}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-sm text-slate-500">Trust Score</p>
                        <p className="text-xl font-black">
                          {business.trust_score || "—"}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-sm text-slate-500">Reviews</p>
                        <p className="text-xl font-black">
                          {business.review_count || 0}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-sm text-slate-500">Complaints</p>
                        <p className="text-xl font-black">
                          {business.complaint_count || 0}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 lg:w-[360px]">
                    <form action={approveBusinessAction}>
                      <input
                        type="hidden"
                        name="business_id"
                        value={business.id}
                      />
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                      >
                        Approve / Activate
                      </button>
                    </form>

                    <form action={verifyBusinessAction} className="space-y-3">
                      <input
                        type="hidden"
                        name="business_id"
                        value={business.id}
                      />

                      <div className="grid grid-cols-2 gap-3">
                        <input
                          name="admin_rating"
                          type="number"
                          min="0"
                          max="5"
                          step="0.1"
                          placeholder="Rating 0-5"
                          defaultValue={business.admin_rating || ""}
                          className="rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-700"
                        />

                        <input
                          name="trust_score"
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          placeholder="Trust 0-100"
                          defaultValue={business.trust_score || ""}
                          className="rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-700"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800"
                      >
                        Verify + Save Rating
                      </button>
                    </form>

                    <form action={unverifyBusinessAction}>
                      <input
                        type="hidden"
                        name="business_id"
                        value={business.id}
                      />
                      <button
                        type="submit"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Mark Unverified
                      </button>
                    </form>

                    <form action={rejectBusinessAction} className="space-y-3">
                      <input
                        type="hidden"
                        name="business_id"
                        value={business.id}
                      />
                      <input
                        name="reason"
                        placeholder="Reject reason optional"
                        className="w-full rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-red-700"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white hover:bg-red-800"
                      >
                        Reject Business
                      </button>
                    </form>
                  </div>
                </div>
              </article>
            ))}

            {businesses.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
                No businesses found.
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}