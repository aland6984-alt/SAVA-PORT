import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getServerDictionary } from "@/lib/i18n/server";
import { roleToPath } from "@/lib/roles";
import { PlaceholderDashboard } from "@/components/dashboard/placeholder-dashboard";

export default async function StudentDashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "student") redirect(`/dashboard/${roleToPath(user.role)}`);

  const { dict } = await getServerDictionary();
  return <PlaceholderDashboard role="student" fullName={user.fullName} dict={dict} />;
}
