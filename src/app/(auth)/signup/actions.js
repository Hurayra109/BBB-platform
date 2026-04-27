"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { DB_CONTRACT } from "@/lib/db/contract";
import { getSafeNextPath } from "@/lib/auth/safe-redirect";
import { ROLES } from "@/lib/auth/roles";

function signupErrorPath(message, next) {
  return `/signup?error=${encodeURIComponent(message)}&next=${encodeURIComponent(
    next
  )}`;
}

function getSignupErrorMessage(error) {
  if (error?.status === 429 || /rate limit/i.test(error?.message || "")) {
    return "Signup email limit has been reached. Please wait a few minutes and try again, or disable email confirmations/configure SMTP in Supabase for the demo.";
  }

  return error?.message || "Unable to create account. Please try again.";
}

async function ensureProfile({ authUserId, email, fullName }) {
  if (!authUserId) {
    return;
  }

  const admin = createAdminClient();
  const client = admin || (await createClient());
  const profilePayload = {
    auth_user_id: authUserId,
    email,
    full_name: fullName,
    role: ROLES.REGULAR_USER,
    account_status: "active",
    metadata: {},
  };

  const { data: existingProfile, error: readError } = await client
    .from(DB_CONTRACT.tables.profiles)
    .select("id")
    .eq("auth_user_id", authUserId)
    .maybeSingle();

  if (readError || existingProfile) {
    return;
  }

  await client.from(DB_CONTRACT.tables.profiles).insert(profilePayload);
}

export async function signupAction(formData) {
  const fullName = String(formData.get("fullName") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const next = getSafeNextPath(formData.get("next"), "/dashboard");

  if (!fullName || !email || !password) {
    redirect(signupErrorPath("Full name, email, and password are required", next));
  }

  if (password.length < 6) {
    redirect(signupErrorPath("Password must be at least 6 characters", next));
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    redirect(signupErrorPath(getSignupErrorMessage(error), next));
  }

  await ensureProfile({
    authUserId: data.user?.id,
    email,
    fullName,
  });

  if (!data.session) {
    redirect(
      `/login?success=${encodeURIComponent(
        "Account created. Check your email to confirm it, then log in."
      )}&next=${encodeURIComponent(next)}`
    );
  }

  redirect(next);
}
