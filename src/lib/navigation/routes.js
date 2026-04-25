import { ROLES } from "@/lib/auth/roles";

export const PUBLIC_ROUTES = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Directory",
    href: "/directory",
  },
];

export const DASHBOARD_ROUTES = {
  [ROLES.REGULAR_USER]: [
    {
      label: "Dashboard",
      href: "/user/dashboard",
    },
    {
      label: "Submit Review",
      href: "/user/reviews/new",
    },
    {
      label: "File Complaint",
      href: "/user/complaints/new",
    },
    {
      label: "Request Quote",
      href: "/user/quotes/new",
    },
  ],

  [ROLES.BUSINESS_OWNER]: [
    {
      label: "Dashboard",
      href: "/owner/dashboard",
    },
    {
      label: "Add Business",
      href: "/owner/businesses/new",
    },
  ],

  [ROLES.ADMIN]: [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
    },
    {
      label: "Users",
      href: "/admin/users",
    },
    {
      label: "Businesses",
      href: "/admin/businesses",
    },
    {
      label: "Reviews",
      href: "/admin/reviews",
    },
    {
      label: "Complaints",
      href: "/admin/complaints",
    },
  ],

  [ROLES.SUPER_ADMIN]: [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
    },
    {
      label: "Users",
      href: "/admin/users",
    },
    {
      label: "Businesses",
      href: "/admin/businesses",
    },
    {
      label: "Reviews",
      href: "/admin/reviews",
    },
    {
      label: "Complaints",
      href: "/admin/complaints",
    },
  ],
};

export function getDashboardRoutesForRole(role) {
  return DASHBOARD_ROUTES[role] || DASHBOARD_ROUTES[ROLES.REGULAR_USER];
}