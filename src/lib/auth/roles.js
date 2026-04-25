import { DB_CONTRACT } from "@/lib/db/contract";

export const ROLES = {
  REGULAR_USER: DB_CONTRACT.roles.regularUser,
  BUSINESS_OWNER: DB_CONTRACT.roles.businessOwner,
  ADMIN: DB_CONTRACT.roles.admin,
  SUPER_ADMIN: DB_CONTRACT.roles.superAdmin,
};

export const ROLE_HOME = {
  [ROLES.REGULAR_USER]: "/user/dashboard",
  [ROLES.BUSINESS_OWNER]: "/owner/dashboard",
  [ROLES.ADMIN]: "/admin/dashboard",
  [ROLES.SUPER_ADMIN]: "/admin/dashboard",
};

export function getRoleHome(role) {
  return ROLE_HOME[role] || "/user/dashboard";
}

export function isValidRole(role) {
  return Object.values(ROLES).includes(role);
}

export function isAdminRole(role) {
  return role === ROLES.ADMIN || role === ROLES.SUPER_ADMIN;
}