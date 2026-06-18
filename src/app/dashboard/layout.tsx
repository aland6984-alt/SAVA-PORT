import { redirect } from "next/navigation";
import Link from "next/link";
import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/auth";
import { Logo } from "@/components/ui/logo";
import { RolePill } from "@/components/ui/role-pill";
import { LangSwitch } from "@/components/ui/lang-switch";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { getServerDictionary } from "@/lib/i18n/server";
import { THEME_COOKIE, type Theme } from "@/lib/theme";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { dict } = await getServerDictionary();
  const cookieStore = await cookies();
  const theme: Theme = cookieStore.get(THEME_COOKIE)?.value === "light" ? "light" : "dark";

  return (
    <div className="portal">
      <header className="topbar">
        <Link href="/dashboard" className="brand-link">
          <Logo size={38} />
          <span className="brand-name">{dict.brand}</span>
        </Link>
        <div className="topbar-actions">
          <RolePill role={user.role} />
          <LangSwitch />
          <ThemeToggle initialTheme={theme} />
          <SignOutButton label={dict.signOut} />
        </div>
      </header>
      <main className="portal-content">{children}</main>
    </div>
  );
}
