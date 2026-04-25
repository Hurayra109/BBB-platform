import "server-only";

import { createClient } from "@/lib/supabase/server";
import { DB_CONTRACT } from "@/lib/db/contract";

async function queryOwnerMemberships(supabase, profileId) {
  const baseSelect = `
    *,
    businesses:business_id (
      *
    )
  `;

  const firstTry = await supabase
    .from(DB_CONTRACT.tables.businessMemberships)
    .select(baseSelect)
    .eq("profile_id", profileId)
    .eq("member_status", "active")
    .order("created_at", { ascending: false });

  if (!firstTry.error) {
    return {
      memberships: firstTry.data || [],
      error: null,
      profileColumn: "profile_id",
    };
  }

  const secondTry = await supabase
    .from(DB_CONTRACT.tables.businessMemberships)
    .select(baseSelect)
    .eq("member_profile_id", profileId)
    .eq("member_status", "active")
    .order("created_at", { ascending: false });

  if (!secondTry.error) {
    return {
      memberships: secondTry.data || [],
      error: null,
      profileColumn: "member_profile_id",
    };
  }

  return {
    memberships: [],
    error: firstTry.error?.message || secondTry.error?.message,
    profileColumn: "profile_id",
  };
}

export async function getOwnerBusinesses(profileId) {
  const supabase = await createClient();
  const result = await queryOwnerMemberships(supabase, profileId);

  return {
    businesses: result.memberships
      .map((membership) => membership.businesses)
      .filter(Boolean),
    memberships: result.memberships,
    error: result.error,
  };
}

export async function getOwnerDashboardData(profileId) {
  const supabase = await createClient();
  const ownerData = await getOwnerBusinesses(profileId);

  const businessIds = ownerData.businesses.map((business) => business.id);

  if (businessIds.length === 0) {
    return {
      businesses: [],
      reviews: [],
      complaints: [],
      quoteRequests: [],
      error: ownerData.error,
    };
  }

  const [reviewsResult, complaintsResult, quotesResult] = await Promise.all([
    supabase
      .from(DB_CONTRACT.tables.reviews)
      .select(
        `
        *,
        businesses:business_id (
          id,
          business_name,
          slug
        )
      `
      )
      .in("business_id", businessIds)
      .order("created_at", { ascending: false })
      .limit(6),

    supabase
      .from(DB_CONTRACT.tables.complaints)
      .select(
        `
        *,
        businesses:business_id (
          id,
          business_name,
          slug
        )
      `
      )
      .in("business_id", businessIds)
      .order("created_at", { ascending: false })
      .limit(6),

    supabase
      .from(DB_CONTRACT.tables.quoteRequests)
      .select(
        `
        *,
        businesses:business_id (
          id,
          business_name,
          slug
        )
      `
      )
      .in("business_id", businessIds)
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  return {
    businesses: ownerData.businesses,
    reviews: reviewsResult.data || [],
    complaints: complaintsResult.data || [],
    quoteRequests: quotesResult.data || [],
    error:
      ownerData.error ||
      reviewsResult.error?.message ||
      complaintsResult.error?.message ||
      quotesResult.error?.message ||
      null,
  };
}

export async function getOwnerBusinessDetail(profileId, businessId) {
  const supabase = await createClient();

  const businessResult = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select("*")
    .eq("id", businessId)
    .maybeSingle();

  if (businessResult.error || !businessResult.data) {
    return {
      business: null,
      contacts: [],
      hours: [],
      media: [],
      reviews: [],
      complaints: [],
      quoteRequests: [],
      quoteResponses: [],
      error: businessResult.error?.message || "Business not found.",
    };
  }

  const membershipCheckOne = await supabase
    .from(DB_CONTRACT.tables.businessMemberships)
    .select("id")
    .eq("business_id", businessId)
    .eq("profile_id", profileId)
    .eq("member_status", "active")
    .maybeSingle();

  let membershipAllowed = Boolean(membershipCheckOne.data);

  if (membershipCheckOne.error) {
    const membershipCheckTwo = await supabase
      .from(DB_CONTRACT.tables.businessMemberships)
      .select("id")
      .eq("business_id", businessId)
      .eq("member_profile_id", profileId)
      .eq("member_status", "active")
      .maybeSingle();

    membershipAllowed = Boolean(membershipCheckTwo.data);
  }

  if (!membershipAllowed) {
    return {
      business: null,
      contacts: [],
      hours: [],
      media: [],
      reviews: [],
      complaints: [],
      quoteRequests: [],
      quoteResponses: [],
      error: "You do not have access to this business.",
    };
  }

  const [
    contactsResult,
    hoursResult,
    mediaResult,
    reviewsResult,
    complaintsResult,
    quoteRequestsResult,
  ] = await Promise.all([
    supabase
      .from(DB_CONTRACT.tables.businessContacts)
      .select("*")
      .eq("business_id", businessId)
      .is("deleted_at", null)
      .order("display_order"),

    supabase
      .from(DB_CONTRACT.tables.businessHours)
      .select("*")
      .eq("business_id", businessId)
      .order("day_of_week"),

    supabase
      .from(DB_CONTRACT.tables.mediaAssets)
      .select("*")
      .eq("owner_type", "business")
      .eq("owner_id", businessId)
      .order("display_order"),

    supabase
      .from(DB_CONTRACT.tables.reviews)
      .select("*")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false }),

    supabase
      .from(DB_CONTRACT.tables.complaints)
      .select("*")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false }),

    supabase
      .from(DB_CONTRACT.tables.quoteRequests)
      .select("*")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false }),
  ]);

  const quoteRequestIds = (quoteRequestsResult.data || []).map(
    (quote) => quote.id
  );

  let quoteResponses = [];

  if (quoteRequestIds.length > 0) {
    const responsesResult = await supabase
      .from(DB_CONTRACT.tables.quoteResponses)
      .select("*")
      .in("quote_request_id", quoteRequestIds)
      .order("created_at", { ascending: false });

    quoteResponses = responsesResult.data || [];
  }

  return {
    business: businessResult.data,
    contacts: contactsResult.data || [],
    hours: hoursResult.data || [],
    media: mediaResult.data || [],
    reviews: reviewsResult.data || [],
    complaints: complaintsResult.data || [],
    quoteRequests: quoteRequestsResult.data || [],
    quoteResponses,
    error:
      contactsResult.error?.message ||
      hoursResult.error?.message ||
      mediaResult.error?.message ||
      reviewsResult.error?.message ||
      complaintsResult.error?.message ||
      quoteRequestsResult.error?.message ||
      null,
  };
}