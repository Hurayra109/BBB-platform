"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { DB_CONTRACT } from "@/lib/db/contract";
import {
  attachWorkflowImageIfPresent,
  validateOptionalImageFile,
} from "@/lib/storage/workflow-media";

function text(formData, key) {
  return String(formData.get(key) || "").trim();
}

function numberOrNull(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function redirectWithError(message) {
  redirect(`/user/quotes/new?error=${encodeURIComponent(message)}`);
}

export async function submitQuoteRequestAction(formData) {
  const { profile } = await requireAuth([ROLES.REGULAR_USER]);

  const businessId = text(formData, "business_id");
  const fullName = text(formData, "full_name");
  const email = text(formData, "email");
  const phone = text(formData, "phone");
  const serviceNeeded = text(formData, "service_needed");
  const message = text(formData, "message");
  const projectLocation = text(formData, "project_location");
  const desiredTimeline = text(formData, "desired_timeline");

  // Keep this simple and safe for now.
  // After enum confirmation, we can allow phone/sms again.
  const preferredContactMethod = "email";

  const budgetMin = numberOrNull(formData.get("budget_min"));
  const budgetMax = numberOrNull(formData.get("budget_max"));
  const currencyCode = text(formData, "currency_code") || "USD";
  const image = formData.get("image");

  if (!profile?.id) redirectWithError("Profile was not found.");
  if (!businessId) redirectWithError("Please select a business.");
  if (!fullName) redirectWithError("Full name is required.");
  if (!email) redirectWithError("Email is required.");
  if (!serviceNeeded) redirectWithError("Service needed is required.");
  if (!message) redirectWithError("Message is required.");

  const imageValidation = validateOptionalImageFile(image);

  if (!imageValidation.ok) {
    redirectWithError(imageValidation.message);
  }

  const supabase = await createClient();

  const { data: businessCheck, error: businessCheckError } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select("id, business_name, status")
    .eq("id", businessId)
    .maybeSingle();

  if (businessCheckError) {
    redirectWithError(`Business check failed: ${businessCheckError.message}`);
  }

  if (!businessCheck) {
    redirectWithError("Selected business was not found or is not accessible.");
  }

  if (businessCheck.status !== "active") {
    redirectWithError(
      `Selected business is not active. Current status: ${businessCheck.status}`
    );
  }

  const quoteRequestId = crypto.randomUUID();

  const { error } = await supabase.from(DB_CONTRACT.tables.quoteRequests).insert({
    id: quoteRequestId,
    business_id: businessId,
    submitted_by_profile_id: profile.id,
    full_name: fullName,
    email,
    phone: phone || null,
    service_needed: serviceNeeded,
    message,
    project_location: projectLocation || null,
    desired_timeline: desiredTimeline || null,
    preferred_contact_method: preferredContactMethod,
    budget_min: budgetMin,
    budget_max: budgetMax,
    currency_code: currencyCode,
    status: "submitted",
  });

  if (error) {
    redirectWithError(error.message);
  }

  const warning = await attachWorkflowImageIfPresent({
    supabase,
    file: image,
    profileId: profile.id,
    ownerType: "quote_request",
    ownerId: quoteRequestId,
    purpose: "quote_attachment",
    folder: "quote-requests",
    visibility: "private",
  });

  const success = "Quote request submitted successfully.";

  if (warning) {
    redirect(
      `/user/dashboard?success=${encodeURIComponent(
        success
      )}&warning=${encodeURIComponent(warning)}`
    );
  }

  redirect(`/user/dashboard?success=${encodeURIComponent(success)}`);
}