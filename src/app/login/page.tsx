import Link from "next/link";
import { CinematicBg } from "@/components/landing/cinematic-bg";
import { Logo } from "@/components/ui/logo";
import { LangSwitch } from "@/components/ui/lang-switch";
import { LoginForm } from "@/components/auth/login-form";
import { getServerDictionary } from "@/lib/i18n/server";

export default async function LoginPage() {
  const { dict } = await getServerDictionary();

  return (
    <main className="auth-shell">
      <CinematicBg />
      <div className="auth-topbar">
        <Link href="/" className="brand-link">
          <Logo size={44} />
        </Link>
        <LangSwitch />
      </div>
      <div className="card glass auth-card rise">
        <h1 className="h1">{dict.signinTitle}</h1>
        <p className="muted">{dict.signinSub}</p>
        <LoginForm dict={dict} />
        <p className="muted auth-switch">
          {dict.noAccount} <Link href="/signup">{dict.btn_create}</Link>
        </p>
      </div>
    </main>
  );
}
