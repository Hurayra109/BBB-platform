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

export async function getCurrentUserWithProfile() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      user: null,
      profile: null,
      role: null,
    };
  }

  let { data: profile, error: profileError } = await supabase
    .from(DB_CONTRACT.authProfileTable)
    .select("*")
    .eq(DB_CONTRACT.authProfileAuthUserIdColumn, user.id)
    .maybeSingle();

  if (profileError) {
    throw new Error(`Failed to load user profile: ${profileError.message}`);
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
