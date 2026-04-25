"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { DB_CONTRACT } from "@/lib/db/contract";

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

async function requireAdmin() {
  return requireAuth([ROLES.ADMIN, ROLES.SUPER_ADMIN]);
}

async function insertModerationAction({
  supabase,
  adminProfileId,
  targetType,
  targetId,
  actionType,
  oldStatus,
  newStatus,
  reason,
  publicNote,
  internalNote,
  oldValues = {},
  newValues = {},
}) {
  const { error } = await supabase
    .from(DB_CONTRACT.tables.moderationActions)
    .insert({
      admin_profile_id: adminProfileId,
      target_type: targetType,
      target_id: targetId,
      action_type: actionType,
      old_status: oldStatus || null,
      new_status: newStatus || null,
      reason: reason || null,
      public_note: publicNote || null,
      internal_note: internalNote || null,
      old_values: oldValues,
      new_values: newValues,
      metadata: {},
    });

  if (error) {
    console.error("Moderation action insert failed:", error.message);
  }
}

export async function updateUserRoleAction(formData) {
  const { profile } = await requireAdmin();

  const profileId = text(formData, "profile_id");
  const role = text(formData, "role");

  const allowedRoles = [
    ROLES.REGULAR_USER,
    ROLES.BUSINESS_OWNER,
    ROLES.ADMIN,
    ROLES.SUPER_ADMIN,
  ];

  if (!profileId) {
    redirectWithError("/admin/users", "Profile ID is missing.");
  }

  if (!allowedRoles.includes(role)) {
    redirectWithError("/admin/users", "Invalid role selected.");
  }

  const supabase = await createClient();

  const { data: oldProfile } = await supabase
    .from(DB_CONTRACT.tables.profiles)
    .select("id, role")
    .eq("id", profileId)
    .maybeSingle();

  const { error } = await supabase
    .from(DB_CONTRACT.tables.profiles)
    .update({ role })
    .eq("id", profileId);

  if (error) {
    redirectWithError("/admin/users", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "profile",
    targetId: profileId,
    actionType: "modify",
    oldStatus: oldProfile?.role,
    newStatus: role,
    reason: "Admin updated user role.",
    internalNote: "Role changed from admin users page.",
    oldValues: oldProfile || {},
    newValues: { role },
  });

  redirect(
    `/admin/users?success=${encodeURIComponent("User role updated successfully.")}`
  );
}

export async function approveBusinessAction(formData) {
  const { profile } = await requireAdmin();

  const businessId = text(formData, "business_id");

  if (!businessId) {
    redirectWithError("/admin/businesses", "Business ID is missing.");
  }

  const supabase = await createClient();

  const { data: oldBusiness } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select("id, status")
    .eq("id", businessId)
    .maybeSingle();

  const { error } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .update({
      status: "active",
      approved_by_profile_id: profile.id,
    })
    .eq("id", businessId);

  if (error) {
    redirectWithError("/admin/businesses", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "business",
    targetId: businessId,
    actionType: "approve",
    oldStatus: oldBusiness?.status,
    newStatus: "active",
    reason: "Business approved by admin.",
    publicNote: "Business approved.",
    internalNote: "Approved from admin businesses page.",
    oldValues: oldBusiness || {},
    newValues: { status: "active" },
  });

  redirect(
    `/admin/businesses?success=${encodeURIComponent(
      "Business approved successfully."
    )}`
  );
}

export async function rejectBusinessAction(formData) {
  const { profile } = await requireAdmin();

  const businessId = text(formData, "business_id");
  const reason = text(formData, "reason") || "Business rejected by admin.";

  if (!businessId) {
    redirectWithError("/admin/businesses", "Business ID is missing.");
  }

  const supabase = await createClient();

  const { data: oldBusiness } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select("id, status")
    .eq("id", businessId)
    .maybeSingle();

  const { error } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .update({
      status: "rejected",
    })
    .eq("id", businessId);

  if (error) {
    redirectWithError("/admin/businesses", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "business",
    targetId: businessId,
    actionType: "reject",
    oldStatus: oldBusiness?.status,
    newStatus: "rejected",
    reason,
    internalNote: reason,
    oldValues: oldBusiness || {},
    newValues: { status: "rejected" },
  });

  redirect(
    `/admin/businesses?success=${encodeURIComponent(
      "Business rejected successfully."
    )}`
  );
}

export async function verifyBusinessAction(formData) {
  const { profile } = await requireAdmin();

  const businessId = text(formData, "business_id");
  const adminRating = numberOrNull(formData.get("admin_rating"));
  const trustScore = numberOrNull(formData.get("trust_score"));

  if (!businessId) {
    redirectWithError("/admin/businesses", "Business ID is missing.");
  }

  const supabase = await createClient();

  const { data: oldBusiness } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select("id, verification_status, admin_rating, trust_score")
    .eq("id", businessId)
    .maybeSingle();

  const payload = {
    verification_status: "verified",
    verified_by_profile_id: profile.id,
  };

  if (adminRating !== null) payload.admin_rating = adminRating;
  if (trustScore !== null) payload.trust_score = trustScore;

  const { error } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .update(payload)
    .eq("id", businessId);

  if (error) {
    redirectWithError("/admin/businesses", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "business",
    targetId: businessId,
    actionType: "verify",
    oldStatus: oldBusiness?.verification_status,
    newStatus: "verified",
    reason: "Business verified by admin.",
    publicNote: "Business verified.",
    internalNote: "Verified from admin businesses page.",
    oldValues: oldBusiness || {},
    newValues: payload,
  });

  redirect(
    `/admin/businesses?success=${encodeURIComponent(
      "Business verified successfully."
    )}`
  );
}

export async function unverifyBusinessAction(formData) {
  const { profile } = await requireAdmin();

  const businessId = text(formData, "business_id");

  if (!businessId) {
    redirectWithError("/admin/businesses", "Business ID is missing.");
  }

  const supabase = await createClient();

  const { data: oldBusiness } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .select("id, verification_status")
    .eq("id", businessId)
    .maybeSingle();

  const { error } = await supabase
    .from(DB_CONTRACT.tables.businesses)
    .update({
      verification_status: "unverified",
    })
    .eq("id", businessId);

  if (error) {
    redirectWithError("/admin/businesses", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "business",
    targetId: businessId,
    actionType: "unverify",
    oldStatus: oldBusiness?.verification_status,
    newStatus: "unverified",
    reason: "Business unverified by admin.",
    internalNote: "Unverified from admin businesses page.",
    oldValues: oldBusiness || {},
    newValues: { verification_status: "unverified" },
  });

  redirect(
    `/admin/businesses?success=${encodeURIComponent(
      "Business unverified successfully."
    )}`
  );
}

export async function moderateReviewAction(formData) {
  const { profile } = await requireAdmin();

  const reviewId = text(formData, "review_id");
  const action = text(formData, "action");
  const adminNotes = text(formData, "admin_notes");

  const actionToStatus = {
    approve: "approved",
    reject: "rejected",
    hide: "hidden",
    flag: "flagged",
  };

  const newStatus = actionToStatus[action];

  if (!reviewId) {
    redirectWithError("/admin/reviews", "Review ID is missing.");
  }

  if (!newStatus) {
    redirectWithError("/admin/reviews", "Invalid review action.");
  }

  const supabase = await createClient();

  const { data: oldReview } = await supabase
    .from(DB_CONTRACT.tables.reviews)
    .select("id, status")
    .eq("id", reviewId)
    .maybeSingle();

  const payload = {
    status: newStatus,
    reviewed_by_profile_id: profile.id,
    admin_notes: adminNotes || null,
  };

  if (newStatus === "approved") {
    payload.approved_by_profile_id = profile.id;
  }

  const { error } = await supabase
    .from(DB_CONTRACT.tables.reviews)
    .update(payload)
    .eq("id", reviewId);

  if (error) {
    redirectWithError("/admin/reviews", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "review",
    targetId: reviewId,
    actionType: action,
    oldStatus: oldReview?.status,
    newStatus,
    reason: adminNotes || `Review ${newStatus}.`,
    publicNote: newStatus === "approved" ? "Review approved." : null,
    internalNote: adminNotes || null,
    oldValues: oldReview || {},
    newValues: payload,
  });

  redirect(
    `/admin/reviews?success=${encodeURIComponent(
      `Review ${newStatus} successfully.`
    )}`
  );
}

export async function moderateComplaintAction(formData) {
  const { profile } = await requireAdmin();

  const complaintId = text(formData, "complaint_id");
  const action = text(formData, "action");
  const resolutionSummary = text(formData, "resolution_summary");
  const businessResponseSummary = text(formData, "business_response_summary");

  const actionToStatus = {
    publish: "published",
    reject: "rejected",
    resolve: "resolved",
    close: "closed",
    hide: "hidden",
    under_review: "under_review",
  };

  const newStatus = actionToStatus[action];

  if (!complaintId) {
    redirectWithError("/admin/complaints", "Complaint ID is missing.");
  }

  if (!newStatus) {
    redirectWithError("/admin/complaints", "Invalid complaint action.");
  }

  const supabase = await createClient();

  const { data: oldComplaint } = await supabase
    .from(DB_CONTRACT.tables.complaints)
    .select("id, status")
    .eq("id", complaintId)
    .maybeSingle();

  const payload = {
    status: newStatus,
  };

  if (newStatus === "resolved") {
    payload.resolved_by_profile_id = profile.id;
    payload.resolution_summary =
      resolutionSummary || "Complaint resolved by admin.";
    payload.business_response_summary = businessResponseSummary || null;
  }

  const { error } = await supabase
    .from(DB_CONTRACT.tables.complaints)
    .update(payload)
    .eq("id", complaintId);

  if (error) {
    redirectWithError("/admin/complaints", error.message);
  }

  await insertModerationAction({
    supabase,
    adminProfileId: profile.id,
    targetType: "complaint",
    targetId: complaintId,
    actionType: action === "publish" ? "approve" : action,
    oldStatus: oldComplaint?.status,
    newStatus,
    reason: resolutionSummary || `Complaint ${newStatus}.`,
    publicNote: newStatus === "published" ? "Complaint published." : null,
    internalNote: businessResponseSummary || null,
    oldValues: oldComplaint || {},
    newValues: payload,
  });

  redirect(
    `/admin/complaints?success=${encodeURIComponent(
      `Complaint ${newStatus} successfully.`
    )}`
  );
}