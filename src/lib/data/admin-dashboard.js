import "server-only";

import { createClient } from "@/lib/supabase/server";
import { DB_CONTRACT } from "@/lib/db/contract";

export async function getAdminDashboardData() {
  const supabase = await createClient();

  const [
    profilesResult,
    businessesResult,
    reviewsResult,
    complaintsResult,
    quotesResult,
  ] = await Promise.all([
    supabase.from(DB_CONTRACT.tables.profiles).select("*").limit(8),

    supabase
      .from(DB_CONTRACT.tables.businesses)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8),

    supabase
      .from(DB_CONTRACT.tables.reviews)
      .select("*, businesses:business_id (business_name, slug)")
      .order("created_at", { ascending: false })
      .limit(8),

    supabase
      .from(DB_CONTRACT.tables.complaints)
      .select("*, businesses:business_id (business_name, slug)")
      .order("created_at", { ascending: false })
      .limit(8),

    supabase
      .from(DB_CONTRACT.tables.quoteRequests)
      .select("*, businesses:business_id (business_name, slug)")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  return {
    profiles: profilesResult.data || [],
    businesses: businessesResult.data || [],
    reviews: reviewsResult.data || [],
    complaints: complaintsResult.data || [],
    quoteRequests: quotesResult.data || [],
    error:
      profilesResult.error?.message ||
      businessesResult.error?.message ||
      reviewsResult.error?.message ||
      complaintsResult.error?.message ||
      quotesResult.error?.message ||
      null,
  };
}

export async function getAdminUsers() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(DB_CONTRACT.tables.profiles)
    .select("*")
    .order("created_at", { ascending: false });

  return {
    users: data || [],
    error: error?.message || null,
  };
}

export async function getAdminBusinesses() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select(
      `
      *,
      categories:category_id (*),
      states:state_id (*),
      cities:city_id (*),
      profiles:created_by_profile_id (
        id,
        email,
        full_name,
        role
      )
    `
    )
    .order("created_at", { ascending: false });

  return {
    businesses: data || [],
    error: error?.message || null,
  };
}

export async function getAdminReviews() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(DB_CONTRACT.tables.reviews)
    .select(
      `
      *,
      businesses:business_id (
        id,
        business_name,
        slug
      ),
      profiles:submitted_by_profile_id (
        id,
        email,
        full_name
      )
    `
    )
    .order("created_at", { ascending: false });

  return {
    reviews: data || [],
    error: error?.message || null,
  };
}

export async function getAdminComplaints() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(DB_CONTRACT.tables.complaints)
    .select(
      `
      *,
      businesses:business_id (
        id,
        business_name,
        slug
      ),
      profiles:submitted_by_profile_id (
        id,
        email,
        full_name
      )
    `
    )
    .order("created_at", { ascending: false });

  return {
    complaints: data || [],
    error: error?.message || null,
  };
}