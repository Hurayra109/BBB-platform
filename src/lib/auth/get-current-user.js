import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { DB_CONTRACT } from "@/lib/db/contract";
import { ROLES } from "@/lib/auth/roles";

async function createMissingProfile(user) {
  const admin = createAdminClient();
  const profilePayload = {
    [DB_CONTRACT.authProfileAuthUserIdColumn]: user.id,
    email: user.email,
    full_name: user.user_metadata?.full_name || null,
    role: ROLES.REGULAR_USER,
    account_status: "active",
    metadata: {},
  };

  if (!admin) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from(DB_CONTRACT.authProfileTable)
      .insert(profilePayload)
      .select("*")
      .single();

    if (error) {
      return null;
    }

    return data;
  }

  const { data, error } = await admin
    .from(DB_CONTRACT.authProfileTable)
    .insert(profilePayload)
    .select("*")
    .single();

  if (error) {
    return null;
  }

  return data;
}

async function getUserFromAuth(supabase) {
  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (!error && user) {
      return user;
    }

    if (error) {
      console.error("Supabase getUser failed:", error.message);
    }
  } catch (error) {
    console.error("Supabase getUser threw:", error.message);
  }

  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      console.error("Supabase getSession failed:", error.message);
      return null;
    }

    return session?.user || null;
  } catch (error) {
    console.error("Supabase getSession threw:", error.message);
    return null;
  }
}

export async function getCurrentUserWithProfile() {
  const supabase = await createClient();

  const user = await getUserFromAuth(supabase);

  if (!user) {
    return {
      user: null,
      profile: null,
      role: null,
    };
  }

  let profile = null;

  try {
    const { data, error: profileError } = await supabase
      .from(DB_CONTRACT.authProfileTable)
      .select("*")
      .eq(DB_CONTRACT.authProfileAuthUserIdColumn, user.id)
      .maybeSingle();

    if (profileError) {
      console.error("Failed to load user profile:", profileError.message);
    } else {
      profile = data;
    }
  } catch (error) {
    console.error("Profile lookup threw:", error.message);
  }

  if (!profile) {
    profile = await createMissingProfile(user);
  }

  const role =
    profile?.[DB_CONTRACT.authProfileRoleColumn] || ROLES.REGULAR_USER;

  return {
    user,
    profile,
    role,
  };
}
