import { redirect } from "next/navigation";
import { getCurrentUserWithProfile } from "@/lib/auth/get-current-user";
import { getRoleHome } from "@/lib/auth/roles";

export async function requireAuth(allowedRoles = []) {
  const { user, profile, role } = await getCurrentUserWithProfile();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    redirect(getRoleHome(role));
  }

  return {
    user,
    profile,
    role,
  };
}
