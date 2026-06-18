import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getServerDictionary } from "@/lib/i18n/server";
import { roleToPath } from "@/lib/roles";
import { PlaceholderDashboard } from "@/components/dashboard/placeholder-dashboard";

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect(`/dashboard/${roleToPath(user.role)}`);

  const { dict } = await getServerDictionary();
  return <PlaceholderDashboard role="admin" fullName={user.fullName} dict={dict} />;
}
