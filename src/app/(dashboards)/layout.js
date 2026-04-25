import DashboardNav from "@/components/dashboard/DashboardNav";
import { getCurrentUserWithProfile } from "@/lib/auth/get-current-user";

export default async function DashboardsLayout({ children }) {
  const { user, profile, role } = await getCurrentUserWithProfile();

  if (!user) {
    return children;
  }

  return (
    <>
      <DashboardNav
        role={role}
        email={user.email}
        fullName={profile?.full_name}
      />

      {children}
    </>
  );
}