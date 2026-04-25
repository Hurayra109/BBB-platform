"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import { submitQuoteRequestAction } from "@/app/(dashboards)/user/quotes/new/actions";

const TABS = [
  { id: "reviews", label: "Reviews" },
  { id: "quote", label: "Get a Quote" },
  { id: "complaints", label: "Complains" },
];

function CountText({ count, singular, plural }) {
  return (
    <p className="text-sm font-semibold text-slate-600">
      {count} {count === 1 ? singular : plural}
    </p>
  );
}

function ReviewList({ businessId, reviews }) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-950">Reviews</h2>
          <CountText
            count={reviews.length}
            singular="person has reviewed this business"
            plural="people have reviewed this business"
          />
        </div>

        <Link
          href={`/user/reviews/new?business_id=${businessId}`}
          className="inline-flex rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
        >
          Leave a Review
        </Link>
      </div>

      {reviews.length > 0 ? (
        <div className="mt-6 space-y-5">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black text-slate-950">
                  {review.title || "Customer Review"}
                </h3>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-black text-amber-700">
                  {review.rating || 0}/5
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                By {review.reviewer_display_name || "Verified User"}
              </p>

              <p className="mt-4 leading-7 text-slate-700">{review.body}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-600">
          No approved reviews are available yet.
        </p>
      )}
    </div>
  );
}

function ComplaintList({ businessId, complaints }) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-950">Complaints</h2>
          <CountText
            count={complaints.length}
            singular="public complaint is available"
            plural="public complaints are available"
          />
        </div>

        <Link
          href={`/user/complaints/new?business_id=${businessId}`}
          className="inline-flex rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white hover:bg-red-800"
        >
          File a Complaint
        </Link>
      </div>

      {complaints.length > 0 ? (
        <div className="mt-6 space-y-5">
          {complaints.map((complaint) => (
            <article
              key={complaint.id}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black text-slate-950">
                  {complaint.title || "Customer Complaint"}
                </h3>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
                  {complaint.status}
                </span>
              </div>

              <p className="mt-4 leading-7 text-slate-700">
                {complaint.description}
              </p>

              {complaint.resolution_summary ? (
                <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
                  <strong>Resolution:</strong> {complaint.resolution_summary}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-600">
          No public complaints are available for this business.
        </p>
      )}
    </div>
  );
}

function QuoteForm({ businessId }) {
  return (
    <div>
      <div>
        <h2 className="text-2xl font-black text-slate-950">Get a Quote</h2>
        <p className="mt-1 text-sm font-semibold text-slate-600">
          Send a private quote request to this business.
        </p>
      </div>

      <form action={submitQuoteRequestAction} className="mt-6 space-y-5">
        <input type="hidden" name="business_id" value={businessId} />

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-slate-700">
              Full name
            </label>
            <input
              name="full_name"
              required
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-slate-700">Email</label>
            <input
              name="email"
              type="email"
              required
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
            />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-slate-700">Phone</label>
            <input
              name="phone"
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
              placeholder="Roof repair, inspection, installation..."
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">Message</label>
          <textarea
            name="message"
            required
            rows={5}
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
              placeholder="This week, next month..."
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
            />
          </div>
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
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-slate-700">Currency</label>
            <input
              name="currency_code"
              defaultValue="USD"
              maxLength={3}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 uppercase outline-none focus:border-blue-700"
            />
          </div>
        </div>

        <SubmitButton
          pendingText="Submitting quote request..."
          className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white hover:bg-blue-800"
        >
          Submit Quote Request
        </SubmitButton>
      </form>
    </div>
  );
}

export default function BusinessProfileTabs({
  businessId,
  reviews,
  complaints,
}) {
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const initialTab = TABS.some((tab) => tab.id === requestedTab)
    ? requestedTab
    : "reviews";
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-3">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-3 text-sm font-black transition ${
                isActive
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {activeTab === "reviews" ? (
          <ReviewList businessId={businessId} reviews={reviews} />
        ) : null}

        {activeTab === "quote" ? <QuoteForm businessId={businessId} /> : null}

        {activeTab === "complaints" ? (
          <ComplaintList businessId={businessId} complaints={complaints} />
        ) : null}
      </div>
    </section>
  );
}
