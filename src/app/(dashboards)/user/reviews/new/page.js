import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getBusinessSelectOptions } from "@/lib/data/user-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import { submitReviewAction } from "./actions";
import SubmitButton from "@/components/ui/SubmitButton";

export default async function NewReviewPage({ searchParams }) {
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
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
            Submit Review
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Share your customer experience
          </h1>

          <p className="mt-3 text-slate-600">
            Reviews are submitted as pending and become public only after admin
            approval.
          </p>

          <form action={submitReviewAction} className="mt-8 space-y-5">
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
                Rating
              </label>

              <select
                name="rating"
                required
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              >
                <option value="">Select rating</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Average</option>
                <option value="2">2 - Poor</option>
                <option value="1">1 - Bad</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Review title
              </label>

              <input
                name="title"
                required
                placeholder="Example: Great service and fast response"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Your review
              </label>

              <textarea
                name="body"
                required
                rows={6}
                placeholder="Write your review..."
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Would you recommend this business?
              </label>

              <select
  name="recommendation"
  defaultValue="recommend"
  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
>
  <option value="recommend">Yes, I recommend this business</option>
  <option value="not_recommend">No, I do not recommend this business</option>
  <option value="neutral">Not sure / neutral</option>
</select>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Display name
              </label>

              <input
                name="reviewer_display_name"
                placeholder="Example: John D."
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Service date
              </label>

              <input
                name="service_date"
                type="date"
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
  pendingText="Submitting review..."
  className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white hover:bg-blue-800"
>
  Submit Review
</SubmitButton>
          </form>
        </section>
      </div>
    </main>
  );
}