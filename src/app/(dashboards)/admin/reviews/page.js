import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getAdminReviews } from "@/lib/data/admin-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import { moderateReviewAction } from "../actions";

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

export default async function AdminReviewsPage({ searchParams }) {
  const params = await searchParams;

  await requireAuth([ROLES.ADMIN, ROLES.SUPER_ADMIN]);

  const { reviews, error } = await getAdminReviews();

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
            Reviews
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Moderate customer reviews
          </h1>

          <p className="mt-3 text-slate-600">
            Approved reviews become public on business detail pages.
          </p>

          <div className="mt-8 grid gap-6">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-3xl border border-slate-200 p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap gap-2">
                      <StatusPill status={review.status} />
                      <StatusPill status={`${review.rating || 0}/5`} />
                      <StatusPill status={review.recommendation} />
                    </div>

                    <h2 className="mt-3 text-2xl font-black text-slate-950">
                      {review.title || "Review"}
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Business:{" "}
                      {review.businesses?.slug ? (
                        <Link
                          href={`/business/${review.businesses.slug}`}
                          className="font-bold text-blue-700"
                        >
                          {review.businesses.business_name}
                        </Link>
                      ) : (
                        review.businesses?.business_name || "Unknown"
                      )}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Submitted by:{" "}
                      {review.profiles?.full_name ||
                        review.profiles?.email ||
                        "Unknown"}
                    </p>

                    <p className="mt-4 leading-7 text-slate-700">
                      {review.body}
                    </p>
                  </div>

                  <form
                    action={moderateReviewAction}
                    className="grid gap-3 lg:w-[320px]"
                  >
                    <input type="hidden" name="review_id" value={review.id} />

                    <textarea
                      name="admin_notes"
                      rows={3}
                      placeholder="Admin note optional"
                      className="rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-700"
                    />

                    <button
                      name="action"
                      value="approve"
                      className="rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                    >
                      Approve
                    </button>

                    <button
                      name="action"
                      value="reject"
                      className="rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white hover:bg-red-800"
                    >
                      Reject
                    </button>

                    <button
                      name="action"
                      value="hide"
                      className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Hide
                    </button>

                    <button
                      name="action"
                      value="flag"
                      className="rounded-xl border border-amber-300 px-4 py-3 text-sm font-bold text-amber-700 hover:bg-amber-50"
                    >
                      Flag
                    </button>
                  </form>
                </div>
              </article>
            ))}

            {reviews.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
                No reviews found.
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}