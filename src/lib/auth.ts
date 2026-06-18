import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/types/database.types";

export interface CurrentUser {
  id: string;
  email: string | null;
  fullName: string;
  role: AppRole;
  department: string | null;
  year: string | null;
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return null;

  const [{ data: profile }, { data: roleRow }] = await Promise.all([
    supabase.from("profiles").select("full_name, department, year").eq("id", user.id).single(),
    supabase.from("user_roles").select("role").eq("user_id", user.id).single(),
  ]);

  if (!profile || !roleRow) return null;

  return {
    id: user.id,
    email: user.email ?? null,
    fullName: profile.full_name,
    role: roleRow.role,
    department: profile.department,
    year: profile.year,
  };
}
