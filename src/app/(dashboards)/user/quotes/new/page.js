import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getBusinessSelectOptions } from "@/lib/data/user-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import { submitQuoteRequestAction } from "./actions";
import SubmitButton from "@/components/ui/SubmitButton";

export default async function NewQuoteRequestPage({ searchParams }) {
  const params = await searchParams;
  const { profile } = await requireAuth([ROLES.REGULAR_USER]);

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
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            Request Quote
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Request pricing from a business
          </h1>

          <p className="mt-3 text-slate-600">
            Quote requests are private. Only the selected business owner and
            admin can view them.
          </p>

          <form action={submitQuoteRequestAction} className="mt-8 space-y-5">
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

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-slate-700">
                  Full name
                </label>

                <input
                  name="full_name"
                  required
                  defaultValue={profile?.full_name || ""}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Email
                </label>

                <input
                  name="email"
                  type="email"
                  required
                  defaultValue={profile?.email || ""}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Phone
              </label>

              <input
                name="phone"
                defaultValue={profile?.phone || ""}
                placeholder="+1 000 000 0000"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Service needed
              </label>

              <input
                name="service_needed"
                required
                placeholder="Example: Plumbing repair, roof inspection, website quote"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Message
              </label>

              <textarea
                name="message"
                required
                rows={6}
                placeholder="Describe what you need..."
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-slate-700">
                  Project location
                </label>

                <input
                  name="project_location"
                  placeholder="City, state, or address"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Desired timeline
                </label>

                <input
                  name="desired_timeline"
                  placeholder="Example: This week, next month"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Preferred contact method
              </label>

              <select
                name="preferred_contact_method"
                defaultValue="email"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="sms">SMS</option>
              </select>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <label className="text-sm font-bold text-slate-700">
                  Budget min
                </label>

                <input
                  name="budget_min"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="100"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Budget max
                </label>

                <input
                  name="budget_max"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="500"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Currency
                </label>

                <input
                  name="currency_code"
                  defaultValue="USD"
                  maxLength={3}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 uppercase outline-none focus:border-blue-700"
                />
              </div>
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
  pendingText="Submitting quote request..."
  className="w-full rounded-xl bg-emerald-700 px-5 py-4 font-bold text-white hover:bg-emerald-800"
>
  Submit Quote Request
</SubmitButton>
          </form>
        </section>
      </div>
    </main>
  );
}