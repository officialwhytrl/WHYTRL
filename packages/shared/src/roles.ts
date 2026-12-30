/** WHYTRL role-based access control (RBAC) primitives. */

export const ROLES = ["USER", "ADMIN", "SUPER_ADMIN"] as const;
export type Role = (typeof ROLES)[number];

const ROLE_RANK: Record<Role, number> = {
  USER: 0,
  ADMIN: 1,
  SUPER_ADMIN: 2,
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

/** True when `role` meets or exceeds the `minimum` required role. */
export function hasRole(role: Role | null | undefined, minimum: Role): boolean {
  if (!role) return false;
  return ROLE_RANK[role] >= ROLE_RANK[minimum];
}

export function isAdmin(role: Role | null | undefined): boolean {
  return hasRole(role, "ADMIN");
}

export function isSuperAdmin(role: Role | null | undefined): boolean {
  return hasRole(role, "SUPER_ADMIN");
}
