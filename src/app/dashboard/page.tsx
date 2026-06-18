import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { roleToPath } from "@/lib/roles";

export default async function DashboardIndexPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  redirect(`/dashboard/${roleToPath(user.role)}`);
}
