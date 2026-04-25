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
  redirect(`/user/complaints/new?error=${encodeURIComponent(message)}`);
}

export async function submitComplaintAction(formData) {
  const { profile } = await requireAuth([ROLES.REGULAR_USER]);

  const businessId = text(formData, "business_id");
  const title = text(formData, "title");
  const description = text(formData, "description");
  const desiredResolution = text(formData, "desired_resolution");
  const complainantDisplayName = text(formData, "complainant_display_name");
  const complainantEmail = text(formData, "complainant_email");
  const complainantPhone = text(formData, "complainant_phone");
  const transactionDate = text(formData, "transaction_date") || null;
  const amountInDispute = numberOrNull(formData.get("amount_in_dispute"));
  const image = formData.get("image");

  if (!profile?.id) redirectWithError("Profile was not found.");
  if (!businessId) redirectWithError("Please select a business.");
  if (!title) redirectWithError("Complaint title is required.");
  if (!description) redirectWithError("Complaint description is required.");
  if (!desiredResolution) {
    redirectWithError("Desired resolution is required.");
  }

  const imageValidation = validateOptionalImageFile(image);

  if (!imageValidation.ok) {
    redirectWithError(imageValidation.message);
  }

  const supabase = await createClient();

  const { data: complaint, error } = await supabase
    .from(DB_CONTRACT.tables.complaints)
    .insert({
      business_id: businessId,
      submitted_by_profile_id: profile.id,
      title,
      description,
      desired_resolution: desiredResolution,
      complaint_priority: "normal",
      status: "submitted",
      complainant_display_name:
        complainantDisplayName || profile.full_name || "Customer",
      complainant_email: complainantEmail || profile.email || null,
      complainant_phone: complainantPhone || profile.phone || null,
      transaction_date: transactionDate,
      amount_in_dispute: amountInDispute,
    })
    .select("id")
    .single();

  if (error) {
    redirectWithError(error.message);
  }

  const warning = await attachWorkflowImageIfPresent({
    supabase,
    file: image,
    profileId: profile.id,
    ownerType: "complaint",
    ownerId: complaint.id,
    purpose: "complaint_attachment",
    folder: "complaints",
    visibility: "private",
  });

  const success = "Complaint submitted successfully and is pending review.";

  if (warning) {
    redirect(
      `/user/dashboard?success=${encodeURIComponent(
        success
      )}&warning=${encodeURIComponent(warning)}`
    );
  }

  redirect(`/user/dashboard?success=${encodeURIComponent(success)}`);
}