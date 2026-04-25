"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSafeNextPath } from "@/lib/auth/safe-redirect";

export async function loginAction(formData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const next = getSafeNextPath(formData.get("next"), "/dashboard");

  if (!email || !password) {
    redirect(
      `/login?error=${encodeURIComponent(
        "Email and password are required"
      )}&next=${encodeURIComponent(next)}`
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect(
      `/login?error=${encodeURIComponent(error.message)}&next=${encodeURIComponent(
        next
      )}`
    );
  }

  redirect(next);
}