import type { AppRole } from "@/types/database.types";

export const ROLES: AppRole[] = ["super_admin", "admin", "teacher", "student"];

export const ROLE_META: Record<
  AppRole,
  { label: string; color: string; prefix: string; emoji: string }
> = {
  super_admin: { label: "Super Admin", color: "#F59E0B", prefix: "SUPER", emoji: "👑" },
  admin: { label: "Admin", color: "#8B5CF6", prefix: "ADMIN", emoji: "🛠️" },
  teacher: { label: "Teacher", color: "#38BDF8", prefix: "TEACH", emoji: "🧑‍🏫" },
  student: { label: "Student", color: "#34D399", prefix: "STU", emoji: "🎓" },
};

export function roleToPath(role: AppRole): string {
  return role.replace(/_/g, "-");
}

export function pathToRole(path: string): AppRole | null {
  const role = path.replace(/-/g, "_");
  return (ROLES as string[]).includes(role) ? (role as AppRole) : null;
}
