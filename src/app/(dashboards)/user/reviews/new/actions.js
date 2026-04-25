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

const ALLOWED_RECOMMENDATIONS = ["recommend", "neutral", "not_recommend"];

function text(formData, key) {
  return String(formData.get(key) || "").trim();
}

function numberOrNull(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function redirectWithError(message) {
  redirect(`/user/reviews/new?error=${encodeURIComponent(message)}`);
}

export async function submitReviewAction(formData) {
  const { profile } = await requireAuth([ROLES.REGULAR_USER]);

  const businessId = text(formData, "business_id");
  const rating = numberOrNull(formData.get("rating"));
  const title = text(formData, "title");
  const body = text(formData, "body");
  const recommendation = text(formData, "recommendation") || "recommend";
  if (!ALLOWED_RECOMMENDATIONS.includes(recommendation)) {
  redirectWithError("Invalid recommendation value.");
}
  const reviewerDisplayName = text(formData, "reviewer_display_name");
  const serviceDate = text(formData, "service_date") || null;
  const image = formData.get("image");

  if (!profile?.id) redirectWithError("Profile was not found.");
  if (!businessId) redirectWithError("Please select a business.");
  if (!rating || rating < 1 || rating > 5) {
    redirectWithError("Rating must be between 1 and 5.");
  }
  if (!title) redirectWithError("Review title is required.");
  if (!body) redirectWithError("Review body is required.");

  const imageValidation = validateOptionalImageFile(image);

  if (!imageValidation.ok) {
    redirectWithError(imageValidation.message);
  }

  const supabase = await createClient();

  const { data: existingReview, error: existingReviewError } = await supabase
  .from(DB_CONTRACT.tables.reviews)
  .select("id, status, created_at")
  .eq("business_id", businessId)
  .eq("submitted_by_profile_id", profile.id)
  .is("deleted_at", null)
  .limit(1)
  .maybeSingle();

if (existingReviewError) {
  redirectWithError(existingReviewError.message);
}

if (existingReview) {
  redirectWithError(
    "You already submitted a review for this business. For this demo, please choose another business."
  );
}

  const { data: review, error } = await supabase
    .from(DB_CONTRACT.tables.reviews)
    .insert({
      business_id: businessId,
      submitted_by_profile_id: profile.id,
      rating,
      title,
      body,
      recommendation,
      status: "pending",
      reviewer_display_name:
        reviewerDisplayName || profile.full_name || "Verified User",
      service_date: serviceDate,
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
    ownerType: "review",
    ownerId: review.id,
    purpose: "review_attachment",
    folder: "reviews",
    visibility: "private",
  });

  const success = "Review submitted successfully and is pending admin approval.";

  if (warning) {
    redirect(
      `/user/dashboard?success=${encodeURIComponent(
        success
      )}&warning=${encodeURIComponent(warning)}`
    );
  }

  redirect(`/user/dashboard?success=${encodeURIComponent(success)}`);
}