import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getAdminComplaints } from "@/lib/data/admin-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import { moderateComplaintAction } from "../actions";

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

export default async function AdminComplaintsPage({ searchParams }) {
  const params = await searchParams;

  await requireAuth([ROLES.ADMIN, ROLES.SUPER_ADMIN]);

  const { complaints, error } = await getAdminComplaints();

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
            Complaints
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Moderate customer complaints
          </h1>

          <p className="mt-3 text-slate-600">
            Published, resolved, and closed complaints can appear on public
            business pages.
          </p>

          <div className="mt-8 grid gap-6">
            {complaints.map((complaint) => (
              <article
                key={complaint.id}
                className="rounded-3xl border border-slate-200 p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap gap-2">
                      <StatusPill status={complaint.status} />
                      <StatusPill status={complaint.complaint_priority} />
                    </div>

                    <h2 className="mt-3 text-2xl font-black text-slate-950">
                      {complaint.title || "Complaint"}
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Business:{" "}
                      {complaint.businesses?.slug ? (
                        <Link
                          href={`/business/${complaint.businesses.slug}`}
                          className="font-bold text-blue-700"
                        >
                          {complaint.businesses.business_name}
                        </Link>
                      ) : (
                        complaint.businesses?.business_name || "Unknown"
                      )}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Submitted by:{" "}
                      {complaint.profiles?.full_name ||
                        complaint.profiles?.email ||
                        "Unknown"}
                    </p>

                    <p className="mt-4 leading-7 text-slate-700">
                      {complaint.description}
                    </p>

                    {complaint.desired_resolution ? (
                      <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                        <strong>Desired resolution:</strong>{" "}
                        {complaint.desired_resolution}
                      </div>
                    ) : null}
                  </div>

                  <form
                    action={moderateComplaintAction}
                    className="grid gap-3 lg:w-[340px]"
                  >
                    <input
                      type="hidden"
                      name="complaint_id"
                      value={complaint.id}
                    />

                    <textarea
                      name="resolution_summary"
                      rows={3}
                      placeholder="Resolution summary"
                      className="rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-700"
                    />

                    <textarea
                      name="business_response_summary"
                      rows={3}
                      placeholder="Business response summary optional"
                      className="rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-700"
                    />

                    <button
                      name="action"
                      value="under_review"
                      className="rounded-xl border border-blue-300 px-4 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50"
                    >
                      Mark Under Review
                    </button>

                    <button
                      name="action"
                      value="publish"
                      className="rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800"
                    >
                      Publish
                    </button>

                    <button
                      name="action"
                      value="resolve"
                      className="rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                    >
                      Resolve
                    </button>

                    <button
                      name="action"
                      value="close"
                      className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Close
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
                      className="rounded-xl border border-amber-300 px-4 py-3 text-sm font-bold text-amber-700 hover:bg-amber-50"
                    >
                      Hide
                    </button>
                  </form>
                </div>
              </article>
            ))}

            {complaints.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
                No complaints found.
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}