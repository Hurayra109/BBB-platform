"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { DB_CONTRACT } from "@/lib/db/contract";

function text(formData, key) {
  return String(formData.get(key) || "").trim();
}

const ALLOWED_CONTACT_TYPES = [
  "principal",
  "customer_service",
  "billing",
  "sales",
  "support",
  "additional",
];

function bool(formData, key) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function numberOrNull(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function redirectWithError(businessId, message) {
  redirect(`/owner/businesses/${businessId}?error=${encodeURIComponent(message)}`);
}

function nonNegativeIntegerOrZero(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) return 0;
  if (number < 0) return 0;

  return Math.floor(number);
}

export async function addContactAction(formData) {
  await requireAuth([ROLES.BUSINESS_OWNER]);

  const businessId = text(formData, "business_id");

  if (!businessId) {
    redirectWithError(businessId, "Business ID is missing.");
  }

  const contactType = text(formData, "contact_type");

if (!contactType) {
  redirectWithError(businessId, "Please select a contact type.");
}

if (!ALLOWED_CONTACT_TYPES.includes(contactType)) {
  redirectWithError(businessId, "Invalid contact type selected.");
}

  const supabase = await createClient();

  const { error } = await supabase.from(DB_CONTRACT.tables.businessContacts).insert({
    business_id: businessId,
    contact_type: text(formData, "contact_type") || "general",
    full_name: text(formData, "full_name") || null,
    title: text(formData, "title") || null,
    email: text(formData, "email") || null,
    phone: text(formData, "phone") || null,
    is_primary: bool(formData, "is_primary"),
    is_public: bool(formData, "is_public"),
    display_order: nonNegativeIntegerOrZero(formData.get("display_order")),
    notes: text(formData, "notes") || null,
  });

  if (error) {
  redirectWithError(businessId, error.message);
}

  redirect(
    `/owner/businesses/${businessId}?success=${encodeURIComponent(
      "Contact added successfully."
    )}`
  );
}

export async function saveHoursAction(formData) {
  await requireAuth([ROLES.BUSINESS_OWNER]);

  const businessId = text(formData, "business_id");

  if (!businessId) {
    redirectWithError(businessId, "Business ID is missing.");
  }

  const supabase = await createClient();

  const rows = [];

  for (let day = 0; day <= 6; day += 1) {
    rows.push({
      business_id: businessId,
      day_of_week: day,
      is_closed: bool(formData, `closed_${day}`),
      is_24_hours: bool(formData, `all_day_${day}`),
      opens_at: text(formData, `opens_${day}`) || null,
      closes_at: text(formData, `closes_${day}`) || null,
      closes_next_day: false,
      notes: text(formData, `notes_${day}`) || null,
    });
  }

  const { error } = await supabase
    .from(DB_CONTRACT.tables.businessHours)
    .upsert(rows, {
      onConflict: "business_id,day_of_week",
    });

  if (error) {
    redirectWithError(businessId, error.message);
  }

  redirect(
    `/owner/businesses/${businessId}?success=${encodeURIComponent(
      "Business hours saved successfully."
    )}`
  );
}

export async function respondToQuoteAction(formData) {
  const { profile } = await requireAuth([ROLES.BUSINESS_OWNER]);

  const businessId = text(formData, "business_id");
  const quoteRequestId = text(formData, "quote_request_id");
  const responseMessage = text(formData, "response_message");

  if (!businessId) {
    redirectWithError(businessId, "Business ID is missing.");
  }

  if (!quoteRequestId) {
    redirectWithError(businessId, "Quote request ID is missing.");
  }

  if (!responseMessage) {
    redirectWithError(businessId, "Response message is required.");
  }

  const supabase = await createClient();

  const responseId = crypto.randomUUID();

  const { error } = await supabase.from(DB_CONTRACT.tables.quoteResponses).insert({
    id: responseId,
    quote_request_id: quoteRequestId,
    responded_by_profile_id: profile.id,
    response_message: responseMessage,
    estimated_price_min: numberOrNull(formData.get("estimated_price_min")),
    estimated_price_max: numberOrNull(formData.get("estimated_price_max")),
    currency_code: text(formData, "currency_code") || "USD",
    valid_until: text(formData, "valid_until") || null,
    is_internal_note: false,
  });

  if (error) {
    redirectWithError(businessId, error.message);
  }

  redirect(
    `/owner/businesses/${businessId}?success=${encodeURIComponent(
      "Quote response sent successfully."
    )}`
  );
}