import { createClient } from "@/lib/supabase/server";
import { DB_CONTRACT } from "@/lib/db/contract";
import { ROLES } from "@/lib/auth/roles";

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

  const { data: profile, error: profileError } = await supabase
    .from(DB_CONTRACT.authProfileTable)
    .select("*")
    .eq(DB_CONTRACT.authProfileAuthUserIdColumn, user.id)
    .maybeSingle();

  if (profileError) {
    throw new Error(`Failed to load user profile: ${profileError.message}`);
  }

  const role =
    profile?.[DB_CONTRACT.authProfileRoleColumn] || ROLES.REGULAR_USER;

  return {
    user,
    profile,
    role,
  };
}