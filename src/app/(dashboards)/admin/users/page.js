import Link from "next/link";
import { requireAuth } from "@/lib/auth/require-auth";
import { ROLES } from "@/lib/auth/roles";
import { getAdminUsers } from "@/lib/data/admin-dashboard";
import MessageBanner from "@/components/ui/MessageBanner";
import { updateUserRoleAction } from "../actions";

function StatusPill({ status }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
      {status || "unknown"}
    </span>
  );
}

export default async function AdminUsersPage({ searchParams }) {
  const params = await searchParams;

  await requireAuth([ROLES.ADMIN, ROLES.SUPER_ADMIN]);

  const { users, error } = await getAdminUsers();

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Link
          href="/admin/dashboard"
          className="text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          ← Back to admin dashboard
        </Link>

        <MessageBanner success={params?.success} error={params?.error || error} />

        <section className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
            Users
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-950">
            Manage platform users
          </h1>

          <p className="mt-3 text-slate-600">
            View profiles and update roles for demo users.
          </p>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-sm text-slate-500">
                  <th className="py-3 pr-4">User</th>
                  <th className="py-3 pr-4">Phone</th>
                  <th className="py-3 pr-4">Current Role</th>
                  <th className="py-3 pr-4">Account Status</th>
                  <th className="py-3 pr-4">Change Role</th>
                </tr>
              </thead>

              <tbody>
                {users.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="py-4 pr-4">
                      <p className="font-bold text-slate-950">
                        {item.full_name || "Unnamed User"}
                      </p>
                      <p className="text-sm text-slate-500">{item.email}</p>
                    </td>

                    <td className="py-4 pr-4 text-sm text-slate-600">
                      {item.phone || "—"}
                    </td>

                    <td className="py-4 pr-4">
                      <StatusPill status={item.role} />
                    </td>

                    <td className="py-4 pr-4">
                      <StatusPill status={item.account_status} />
                    </td>

                    <td className="py-4 pr-4">
                      <form action={updateUserRoleAction} className="flex gap-2">
                        <input type="hidden" name="profile_id" value={item.id} />

                        <select
                          name="role"
                          defaultValue={item.role}
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                        >
                          <option value="regular_user">Regular User</option>
                          <option value="business_owner">Business Owner</option>
                          <option value="admin">Admin</option>
                          <option value="super_admin">Super Admin</option>
                        </select>

                        <button
                          type="submit"
                          className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white"
                        >
                          Save
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 ? (
              <p className="py-8 text-center text-slate-600">
                No users found.
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}