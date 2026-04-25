import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getReferenceFilters } from "@/lib/data/public-directory";
import MessageBanner from "@/components/ui/MessageBanner";
import BusinessProfileForm from "@/components/owner/BusinessProfileForm";
import { createBusinessAction } from "../actions";

export default async function NewBusinessPage({ searchParams }) {
  const params = await searchParams;

  await requireAuth([ROLES.BUSINESS_OWNER]);

  const filters = await getReferenceFilters();

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/owner/dashboard"
          className="text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          ← Back to owner dashboard
        </Link>

        <MessageBanner error={params?.error} />

        <section className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
            Create Business
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Add your business profile
          </h1>

          <p className="mt-3 text-slate-600">
            New businesses are submitted as pending review. Admin can verify,
            rate, and activate them later.
          </p>

          <div className="mt-8">
            <BusinessProfileForm
              business={null}
              filters={filters}
              action={createBusinessAction}
              submitLabel="Create Business Profile"
            />
          </div>
        </section>
      </div>
    </main>
  );
}