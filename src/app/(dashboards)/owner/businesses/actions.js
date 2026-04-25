"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { DB_CONTRACT } from "@/lib/db/contract";
import { slugify } from "@/lib/utils/slugify";
import { uploadBusinessImageIfPresent } from "@/lib/storage/business-media";

function text(formData, key) {
  return String(formData.get(key) || "").trim();
}

function numberOrNull(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function redirectWithError(path, message) {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

function cleanUrl(value) {
  const url = String(value || "").trim();

  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;

  return `https://${url}`;
}

function getBusinessPayload(formData, profileId) {
  const businessName = text(formData, "business_name");
  const manualSlug = text(formData, "slug");
  const slug = slugify(manualSlug || businessName);

  return {
    business_name: businessName,
    legal_name: text(formData, "legal_name") || null,
    slug,
    description: text(formData, "description") || null,
    short_description: text(formData, "short_description") || null,
    category_id: text(formData, "category_id") || null,
    state_id: text(formData, "state_id") || null,
    city_id: text(formData, "city_id") || null,
    address_line_1: text(formData, "address_line_1") || null,
    address_line_2: text(formData, "address_line_2") || null,
    zip_code: text(formData, "zip_code") || null,
    phone: text(formData, "phone") || null,
    email: text(formData, "email") || null,
    website_url: cleanUrl(text(formData, "website_url")),
    years_in_business: numberOrNull(formData.get("years_in_business")),
    entity_type: text(formData, "entity_type") || null,
    created_by_profile_id: profileId,
  };
}

export async function createBusinessAction(formData) {
  const { profile } = await requireAuth([ROLES.BUSINESS_OWNER]);

  if (!profile?.id) {
    redirectWithError("/owner/businesses/new", "Profile was not found.");
  }

  const payload = getBusinessPayload(formData, profile.id);

  if (!payload.business_name) {
    redirectWithError("/owner/businesses/new", "Business name is required.");
  }

  if (!payload.slug) {
    redirectWithError("/owner/businesses/new", "Business slug is required.");
  }

  const logo = formData.get("logo");
  const cover = formData.get("cover");

  const supabase = await createClient();

  const businessId = crypto.randomUUID();

  const { error } = await supabase.from(DB_CONTRACT.tables.businesses).insert({
    id: businessId,
    ...payload,
  });

  if (error) {
    redirectWithError("/owner/businesses/new", error.message);
  }

  const warnings = [];

  const logoWarning = await uploadBusinessImageIfPresent({
    supabase,
    file: logo,
    profileId: profile.id,
    businessId,
    purpose: "business_logo",
    folder: "logo",
    altText: `${payload.business_name} logo`,
  });

  if (logoWarning) warnings.push(logoWarning);

  const coverWarning = await uploadBusinessImageIfPresent({
    supabase,
    file: cover,
    profileId: profile.id,
    businessId,
    purpose: "business_cover",
    folder: "cover",
    altText: `${payload.business_name} cover image`,
  });

  if (coverWarning) warnings.push(coverWarning);

  const success = "Business profile created successfully and is pending admin review.";

  if (warnings.length > 0) {
    redirect(
      `/owner/businesses/${businessId}?success=${encodeURIComponent(
        success
      )}&warning=${encodeURIComponent(warnings.join(" "))}`
    );
  }

  redirect(`/owner/businesses/${businessId}?success=${encodeURIComponent(success)}`);
}

export async function updateBusinessAction(formData) {
  const { profile } = await requireAuth([ROLES.BUSINESS_OWNER]);

  const businessId = text(formData, "business_id");
  const logo = formData.get("logo");
  const cover = formData.get("cover");

  if (!businessId) {
    redirectWithError("/owner/dashboard", "Business ID is missing.");
  }

  const payload = getBusinessPayload(formData, profile.id);

  delete payload.created_by_profile_id;

  if (!payload.business_name) {
    redirectWithError(
      `/owner/businesses/${businessId}`,
      "Business name is required."
    );
  }

  if (!payload.slug) {
    redirectWithError(
      `/owner/businesses/${businessId}`,
      "Business slug is required."
    );
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .update(payload)
    .eq("id", businessId);

  if (error) {
    redirectWithError(`/owner/businesses/${businessId}`, error.message);
  }

  const warnings = [];

  const logoWarning = await uploadBusinessImageIfPresent({
    supabase,
    file: logo,
    profileId: profile.id,
    businessId,
    purpose: "business_logo",
    folder: "logo",
    altText: `${payload.business_name} logo`,
  });

  if (logoWarning) warnings.push(logoWarning);

  const coverWarning = await uploadBusinessImageIfPresent({
    supabase,
    file: cover,
    profileId: profile.id,
    businessId,
    purpose: "business_cover",
    folder: "cover",
    altText: `${payload.business_name} cover image`,
  });

  if (coverWarning) warnings.push(coverWarning);

  const success = "Business profile updated successfully.";

  if (warnings.length > 0) {
    redirect(
      `/owner/businesses/${businessId}?success=${encodeURIComponent(
        success
      )}&warning=${encodeURIComponent(warnings.join(" "))}`
    );
  }

  redirect(`/owner/businesses/${businessId}?success=${encodeURIComponent(success)}`);
}