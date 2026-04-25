import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getBusinessSelectOptions } from "@/lib/data/user-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import { submitComplaintAction } from "./actions";
import SubmitButton from "@/components/ui/SubmitButton";

export default async function NewComplaintPage({ searchParams }) {
  const params = await searchParams;
  await requireAuth([ROLES.REGULAR_USER]);

  const businesses = await getBusinessSelectOptions();
  const selectedBusinessId = params?.business_id || "";

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href="/user/dashboard"
          className="text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          ← Back to dashboard
        </Link>

        <MessageBanner error={params?.error} />

        <section className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-700">
            File Complaint
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Submit a complaint
          </h1>

          <p className="mt-3 text-slate-600">
            Complaints are reviewed by admin before becoming public.
          </p>

          <form action={submitComplaintAction} className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-bold text-slate-700">
                Business
              </label>

              <select
                name="business_id"
                defaultValue={selectedBusinessId}
                required
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              >
                <option value="">Select business</option>

                {businesses.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Complaint title
              </label>

              <input
                name="title"
                required
                placeholder="Example: Service was not completed"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Complaint description
              </label>

              <textarea
                name="description"
                required
                rows={6}
                placeholder="Explain what happened..."
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Desired resolution
              </label>

              <textarea
                name="desired_resolution"
                required
                rows={4}
                placeholder="What outcome are you requesting?"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-slate-700">
                  Display name
                </label>

                <input
                  name="complainant_display_name"
                  placeholder="Example: John D."
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Email
                </label>

                <input
                  name="complainant_email"
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-slate-700">
                  Phone
                </label>

                <input
                  name="complainant_phone"
                  placeholder="+1 000 000 0000"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Transaction date
                </label>

                <input
                  name="transaction_date"
                  type="date"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Amount in dispute
              </label>

              <input
                name="amount_in_dispute"
                type="number"
                min="0"
                step="0.01"
                placeholder="Example: 250"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Upload image optional
              </label>

              <input
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
              />

              <p className="mt-2 text-xs text-slate-500">
                JPG, PNG, WEBP, or GIF. Max 5MB.
              </p>
            </div>

            <SubmitButton
  pendingText="Submitting complaint..."
  className="w-full rounded-xl bg-red-700 px-5 py-4 font-bold text-white hover:bg-red-800"
>
  Submit Complaint
</SubmitButton>
          </form>
        </section>
      </div>
    </main>
  );
}