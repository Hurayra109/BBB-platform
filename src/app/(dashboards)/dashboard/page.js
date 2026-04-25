import { redirect } from "next/navigation";
import { getCurrentUserWithProfile } from "@/lib/auth/get-current-user";
import { getRoleHome } from "@/lib/auth/roles";

export default async function DashboardRedirectPage() {
  const { user, role } = await getCurrentUserWithProfile();

  if (!user) {
    redirect("/login");
  }

  redirect(getRoleHome(role));
}