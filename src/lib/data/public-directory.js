import { createClient } from "@/lib/supabase/server";
import { DB_CONTRACT } from "@/lib/db/contract";

function getSingleValue(value) {
  if (Array.isArray(value)) return value[0] || "";
  return value || "";
}

function cleanText(value) {
  const text = String(getSingleValue(value) || "").trim();
  return text.length > 0 ? text : null;
}

function cleanNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function getItemName(item) {
  return (
    item.name ||
    item.category_name ||
    item.state_name ||
    item.city_name ||
    item.title ||
    ""
  );
}

function sortReferenceItems(items) {
  return [...items].sort((a, b) => {
    const aOrder = Number(a.display_order ?? 9999);
    const bOrder = Number(b.display_order ?? 9999);

    if (aOrder !== bOrder) return aOrder - bOrder;

    return getItemName(a).localeCompare(getItemName(b));
  });
}

async function readReferenceTable(supabase, tableName) {
  const activeResult = await supabase
    .from(tableName)
    .select("*")
    .eq("is_active", true);

  if (!activeResult.error) {
    return sortReferenceItems(activeResult.data || []);
  }

  const fallbackResult = await supabase.from(tableName).select("*");

  if (fallbackResult.error) {
    console.error(`Failed to load ${tableName}:`, fallbackResult.error.message);
    return [];
  }

  return sortReferenceItems(fallbackResult.data || []);
}

export function normalizeDirectorySearchParams(searchParams = {}) {
  const page = cleanNumber(getSingleValue(searchParams.page), 1);
  const limit = cleanNumber(getSingleValue(searchParams.limit), 20);

  return {
    search: cleanText(searchParams.search),
    location: cleanText(searchParams.location),
    category: cleanText(searchParams.category),
    state: cleanText(searchParams.state),
    city: cleanText(searchParams.city),
    zip: cleanText(searchParams.zip),
    verified:
      getSingleValue(searchParams.verified) === "true" ||
      getSingleValue(searchParams.verified) === "on",
    page,
    limit,
    offset: (page - 1) * limit,
  };
}

export async function getReferenceFilters() {
  const supabase = await createClient();

  const [categories, states, cities] = await Promise.all([
    readReferenceTable(supabase, DB_CONTRACT.tables.categories),
    readReferenceTable(supabase, DB_CONTRACT.tables.states),
    readReferenceTable(supabase, DB_CONTRACT.tables.cities),
  ]);

  return {
    categories,
    states,
    cities,
  };
}

export async function searchBusinesses(filters = {}) {
  const supabase = await createClient();

  const limit = cleanNumber(filters.limit, 20);
  const offset = cleanNumber(filters.offset + 1, 1) - 1;
  const hasZipFilter = Boolean(filters.zip);
  const hasLocationFilter = Boolean(filters.location);

  const rpcLimit =
    hasZipFilter || hasLocationFilter ? Math.max(limit * 5, 100) : limit;
  const rpcOffset = hasZipFilter || hasLocationFilter ? 0 : offset;

  const { data, error } = await supabase.rpc(
    DB_CONTRACT.rpcs.searchBusinessDirectory,
    {
      input_search: filters.search || null,
      input_category_slug: filters.category || null,
      input_state_slug: filters.state || null,
      input_city_slug: filters.city || null,
      input_verified_only: Boolean(filters.verified),
      input_limit: rpcLimit,
      input_offset: rpcOffset,
    }
  );

  if (error) {
    console.error("Business search failed:", error.message);

    return {
      businesses: [],
      error: error.message,
    };
  }

  let businesses = Array.isArray(data) ? data : [];

  if (hasZipFilter) {
    const normalizedZip = String(filters.zip).toLowerCase();

    businesses = businesses.filter((business) => {
      return String(business.zip_code || "")
        .toLowerCase()
        .includes(normalizedZip);
    });

    businesses = businesses.slice(offset, offset + limit);
  }

  if (hasLocationFilter) {
    const normalizedLocation = String(filters.location).toLowerCase();

    businesses = businesses.filter((business) => {
      return [
        business.city_name,
        business.city_slug,
        business.state_name,
        business.state_slug,
        business.zip_code,
      ].some((value) => {
        return String(value || "")
          .toLowerCase()
          .includes(normalizedLocation);
      });
    });

    businesses = businesses.slice(offset, offset + limit);
  }

  return {
    businesses,
    error: null,
  };
}

export async function getFeaturedBusinesses() {
  const { businesses } = await searchBusinesses({
    limit: 6,
    offset: 0,
    verified: false,
  });

  return businesses;
}

export async function getBusinessPublicDetails(slug) {
  const supabase = await createClient();

  const { data: profileData, error: profileError } = await supabase.rpc(
    DB_CONTRACT.rpcs.getBusinessPublicProfile,
    {
      input_slug: slug,
    }
  );

  if (profileError) {
    console.error("Business detail RPC failed:", profileError.message);

    return {
      business: null,
      hours: [],
      contacts: [],
      media: [],
      reviews: [],
      complaints: [],
      error: profileError.message,
    };
  }

  const business = Array.isArray(profileData) ? profileData[0] : profileData;

  if (!business) {
    return {
      business: null,
      hours: [],
      contacts: [],
      media: [],
      reviews: [],
      complaints: [],
      error: null,
    };
  }

  const businessId = business.business_id || business.id;

  const [
    hoursResult,
    contactsResult,
    mediaResult,
    reviewsResult,
    complaintsResult,
  ] = await Promise.all([
    supabase
      .from(DB_CONTRACT.tables.businessHours)
      .select("*")
      .eq("business_id", businessId)
      .order("day_of_week"),

    supabase
      .from(DB_CONTRACT.tables.businessContacts)
      .select("*")
      .eq("business_id", businessId)
      .eq("is_public", true)
      .is("deleted_at", null)
      .order("display_order"),

    supabase
      .from(DB_CONTRACT.tables.mediaAssets)
      .select("*")
      .eq("owner_type", "business")
      .eq("owner_id", businessId)
      .eq("visibility", "public")
      .order("display_order"),

    supabase
      .from(DB_CONTRACT.tables.reviews)
      .select("*")
      .eq("business_id", businessId)
      .eq("status", "approved")
      .is("deleted_at", null)
      .order("approved_at", { ascending: false }),

    supabase
      .from(DB_CONTRACT.tables.complaints)
      .select("*")
      .eq("business_id", businessId)
      .in("status", ["published", "resolved", "closed"])
      .is("deleted_at", null)
      .order("published_at", { ascending: false }),
  ]);

  return {
    business,
    hours: hoursResult.data || [],
    contacts: contactsResult.data || [],
    media: mediaResult.data || [],
    reviews: reviewsResult.data || [],
    complaints: complaintsResult.data || [],
    error: null,
  };
}
