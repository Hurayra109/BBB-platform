import "server-only";

import { createClient } from "@/lib/supabase/server";
import { DB_CONTRACT } from "@/lib/db/contract";
import { searchBusinesses } from "@/lib/data/public-directory";

export async function getUserDashboardData(profileId) {
  const supabase = await createClient();

  const [reviewsResult, complaintsResult, quotesResult] = await Promise.all([
    supabase
      .from(DB_CONTRACT.tables.reviews)
      .select(
        `
        *,
        businesses:business_id (
          business_name,
          slug
        )
      `
      )
      .eq("submitted_by_profile_id", profileId)
      .order("created_at", { ascending: false })
      .limit(5),

    supabase
      .from(DB_CONTRACT.tables.complaints)
      .select(
        `
        *,
        businesses:business_id (
          business_name,
          slug
        )
      `
      )
      .eq("submitted_by_profile_id", profileId)
      .order("created_at", { ascending: false })
      .limit(5),

    supabase
      .from(DB_CONTRACT.tables.quoteRequests)
      .select(
        `
        *,
        businesses:business_id (
          business_name,
          slug
        )
      `
      )
      .eq("submitted_by_profile_id", profileId)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return {
    reviews: reviewsResult.data || [],
    complaints: complaintsResult.data || [],
    quotes: quotesResult.data || [],
    errors: [
      reviewsResult.error?.message,
      complaintsResult.error?.message,
      quotesResult.error?.message,
    ].filter(Boolean),
  };
}

export async function getBusinessSelectOptions() {
  const { businesses } = await searchBusinesses({
    limit: 100,
    offset: 0,
    verified: false,
  });

  return businesses.map((business) => ({
    id: business.business_id,
    name: business.business_name,
    slug: business.slug,
    label: [
      business.business_name,
      business.city_name,
      business.state_name,
      business.zip_code,
    ]
      .filter(Boolean)
      .join(" · "),
  }));
}