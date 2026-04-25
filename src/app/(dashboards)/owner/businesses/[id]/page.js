import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getReferenceFilters } from "@/lib/data/public-directory";
import { getOwnerBusinessDetail } from "@/lib/data/owner-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import BusinessProfileForm from "@/components/owner/BusinessProfileForm";
import { updateBusinessAction } from "../actions";
import {
  addContactAction,
  saveHoursAction,
  respondToQuoteAction,
} from "./actions";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

function getPrimaryMedia(media, purpose) {
  return (
    media.find((item) => item.purpose === purpose && item.is_primary) ||
    media.find((item) => item.purpose === purpose)
  );
}

function getHourForDay(hours, day) {
  return (
    hours.find((item) => Number(item.day_of_week) === Number(day)) || {
      day_of_week: day,
      is_closed: false,
      is_24_hours: false,
      opens_at: "09:00",
      closes_at: "17:00",
      notes: "",
    }
  );
}

function money(value, currency = "USD") {
  if (value === null || value === undefined || value === "") return "—";

  return `${currency} ${value}`;
}

export default async function OwnerBusinessDetailPage({ params, searchParams }) {
  const resolvedParams = await params;
  const query = await searchParams;

  const { profile } = await requireAuth([ROLES.BUSINESS_OWNER]);

  const [filters, detail] = await Promise.all([
    getReferenceFilters(),
    getOwnerBusinessDetail(profile.id, resolvedParams.id),
  ]);

  if (!detail.business) {
    notFound();
  }

  const logo = getPrimaryMedia(detail.media, "business_logo");
  const cover = getPrimaryMedia(detail.media, "business_cover");

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Link
          href="/owner/dashboard"
          className="text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          ← Back to owner dashboard
        </Link>

        <MessageBanner
          success={query?.success}
          warning={query?.warning}
          error={query?.error || detail.error}
        />

        <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="h-56 bg-slate-200">
            {cover?.public_url ? (
              <img
                src={cover.public_url}
                alt="Business cover"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-slate-950 text-white">
                <p className="text-2xl font-black">Cover image not uploaded</p>
              </div>
            )}
          </div>

          <div className="p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="flex gap-5">
                <div className="-mt-16 flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-slate-100 shadow-lg">
                  {logo?.public_url ? (
                    <img
                      src={logo.public_url}
                      alt="Business logo"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-black text-slate-400">
                      {detail.business.business_name?.slice(0, 1)}
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap gap-2">
                    <StatusPill status={detail.business.status} />
                    <StatusPill status={detail.business.verification_status} />
                  </div>

                  <h1 className="mt-3 break-words text-3xl font-black text-slate-950 md:text-5xl">
                    {detail.business.business_name}
                  </h1>

                  {detail.business.slug ? (
                    <Link
                      href={`/business/${detail.business.slug}`}
                      className="mt-3 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900"
                    >
                      View public profile →
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <section className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
                Edit Business
              </p>

              <h2 className="mt-3 text-2xl font-black text-slate-950">
                Business profile information
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Business owners can update profile data, but admin-only fields
                like verification, rating, trust score, and status stay protected.
              </p>

              <div className="mt-8">
                <BusinessProfileForm
                  business={detail.business}
                  filters={filters}
                  action={updateBusinessAction}
                  submitLabel="Save Business Profile"
                />
              </div>
            </section>

            <section className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
                Contacts
              </p>

              <h2 className="mt-3 text-2xl font-black text-slate-950">
                Public contact information
              </h2>

              <form action={addContactAction} className="mt-6 space-y-5">
                <input type="hidden" name="business_id" value={detail.business.id} />

                <div className="grid gap-5 md:grid-cols-2">
                  <div>

                    <div>
  <label className="text-sm font-bold text-slate-700">
    Contact type
  </label>

  <select
    name="contact_type"
    required
    defaultValue=""
    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
  >
    <option value="">Select contact type</option>
    <option value="principal">Principal Contact</option>
    <option value="customer_service">Customer Service</option>
    <option value="billing">Billing</option>
    <option value="sales">Sales</option>
    <option value="support">Support</option>
    <option value="additional">General / Additional</option>
  </select>

  <p className="mt-2 text-xs text-slate-500">
    “General” is saved as “additional” because that is the allowed database enum value.
  </p>
</div>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-slate-700">
                      Full name
                    </label>

                    <input
                      name="full_name"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-bold text-slate-700">
                      Title
                    </label>

                    <input
                      name="title"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-bold text-slate-700">
                      Display order
                    </label>

                    <input
  name="display_order"
  type="number"
  min="0"
  step="1"
  defaultValue="0"
  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
/>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-bold text-slate-700">
                      Email
                    </label>

                    <input
                      name="email"
                      type="email"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-bold text-slate-700">
                      Phone
                    </label>

                    <input
                      name="phone"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700">
                    Notes
                  </label>

                  <textarea
                    name="notes"
                    rows={3}
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                  />
                </div>

                <div className="flex flex-wrap gap-5">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                    <input name="is_primary" type="checkbox" />
                    Primary contact
                  </label>

                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                    <input name="is_public" type="checkbox" defaultChecked />
                    Public contact
                  </label>
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
                >
                  Add Contact
                </button>
              </form>

              <div className="mt-8 space-y-4">
                {detail.contacts.length > 0 ? (
                  detail.contacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex flex-wrap justify-between gap-3">
                        <div>
                          <p className="font-black text-slate-950">
                            {contact.full_name || contact.contact_type}
                          </p>

                          <p className="mt-1 text-sm text-slate-600">
                            {contact.email || "No email"} ·{" "}
                            {contact.phone || "No phone"}
                          </p>
                        </div>

                        <StatusPill
                          status={contact.is_public ? "public" : "private"}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">
                    No contacts added yet.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
                Hours
              </p>

              <h2 className="mt-3 text-2xl font-black text-slate-950">
                Business hours
              </h2>

              <form action={saveHoursAction} className="mt-6 space-y-4">
                <input type="hidden" name="business_id" value={detail.business.id} />

                {DAY_NAMES.map((dayName, day) => {
                  const hour = getHourForDay(detail.hours, day);

                  return (
                    <div
                      key={day}
                      className="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-[140px_1fr_1fr_1fr]"
                    >
                      <p className="font-bold text-slate-950">{dayName}</p>

                      <input
                        name={`opens_${day}`}
                        type="time"
                        defaultValue={hour.opens_at?.slice(0, 5) || "09:00"}
                        className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                      />

                      <input
                        name={`closes_${day}`}
                        type="time"
                        defaultValue={hour.closes_at?.slice(0, 5) || "17:00"}
                        className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                      />

                      <div className="flex flex-col gap-2 text-sm font-bold text-slate-700">
                        <label className="flex items-center gap-2">
                          <input
                            name={`closed_${day}`}
                            type="checkbox"
                            defaultChecked={hour.is_closed}
                          />
                          Closed
                        </label>

                        <label className="flex items-center gap-2">
                          <input
                            name={`all_day_${day}`}
                            type="checkbox"
                            defaultChecked={hour.is_24_hours}
                          />
                          24 hours
                        </label>
                      </div>
                    </div>
                  );
                })}

                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
                >
                  Save Business Hours
                </button>
              </form>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">
                Business Trust Status
              </h2>

              <div className="mt-5 space-y-3 text-sm text-slate-700">
                <p>
                  <strong>Status:</strong> {detail.business.status || "—"}
                </p>

                <p>
                  <strong>Verification:</strong>{" "}
                  {detail.business.verification_status || "—"}
                </p>

                <p>
                  <strong>Admin rating:</strong>{" "}
                  {detail.business.admin_rating || "Not rated"}
                </p>

                <p>
                  <strong>Trust score:</strong>{" "}
                  {detail.business.trust_score || "Not scored"}
                </p>
              </div>
            </section>

            <section className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">
                Reviews
              </h2>

              <div className="mt-5 space-y-4">
                {detail.reviews.length > 0 ? (
                  detail.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-bold text-slate-950">
                          {review.title || "Review"}
                        </p>

                        <StatusPill status={review.status} />
                      </div>

                      <p className="mt-2 text-sm text-slate-600">
                        Rating: {review.rating}/5
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">No reviews yet.</p>
                )}
              </div>
            </section>

            <section className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">
                Complaints
              </h2>

              <div className="mt-5 space-y-4">
                {detail.complaints.length > 0 ? (
                  detail.complaints.map((complaint) => (
                    <div
                      key={complaint.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-bold text-slate-950">
                          {complaint.title || "Complaint"}
                        </p>

                        <StatusPill status={complaint.status} />
                      </div>

                      <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                        {complaint.description}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">No complaints yet.</p>
                )}
              </div>
            </section>

            <section className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">
                Quote Requests
              </h2>

              <div className="mt-5 space-y-5">
                {detail.quoteRequests.length > 0 ? (
                  detail.quoteRequests.map((quote) => (
                    <div
                      key={quote.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-bold text-slate-950">
                          {quote.service_needed || "Quote request"}
                        </p>

                        <StatusPill status={quote.status} />
                      </div>

                      <p className="mt-2 text-sm text-slate-600">
                        From: {quote.full_name} · {quote.email}
                      </p>

                      <p className="mt-2 text-sm text-slate-600">
                        Budget: {money(quote.budget_min, quote.currency_code)} -{" "}
                        {money(quote.budget_max, quote.currency_code)}
                      </p>

                      <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-700">
                        {quote.message}
                      </p>

                      <form
                        action={respondToQuoteAction}
                        className="mt-4 space-y-3 border-t border-slate-200 pt-4"
                      >
                        <input
                          type="hidden"
                          name="business_id"
                          value={detail.business.id}
                        />

                        <input
                          type="hidden"
                          name="quote_request_id"
                          value={quote.id}
                        />

                        <textarea
                          name="response_message"
                          rows={3}
                          required
                          placeholder="Write response to customer..."
                          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700"
                        />

                        <div className="grid gap-3 md:grid-cols-2">
                          <input
                            name="estimated_price_min"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Min price"
                            className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700"
                          />

                          <input
                            name="estimated_price_max"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Max price"
                            className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700"
                          />
                        </div>

                        <div className="grid gap-3 md:grid-cols-2">
                          <input
                            name="currency_code"
                            defaultValue={quote.currency_code || "USD"}
                            maxLength={3}
                            className="rounded-xl border border-slate-300 px-4 py-3 text-sm uppercase outline-none focus:border-blue-700"
                          />

                          <input
                            name="valid_until"
                            type="date"
                            className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                        >
                          Send Quote Response
                        </button>
                      </form>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">
                    No quote requests yet.
                  </p>
                )}
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}