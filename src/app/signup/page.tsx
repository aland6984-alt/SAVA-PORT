import Link from "next/link";
import { CinematicBg } from "@/components/landing/cinematic-bg";
import { Logo } from "@/components/ui/logo";
import { LangSwitch } from "@/components/ui/lang-switch";
import { SignupForm } from "@/components/auth/signup-form";
import { getServerDictionary } from "@/lib/i18n/server";

export default async function SignupPage() {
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
        <h1 className="h1">{dict.signupTitle}</h1>
        <p className="muted">{dict.signupSub}</p>
        <SignupForm dict={dict} />
        <p className="muted auth-switch">
          {dict.haveAccount} <Link href="/login">{dict.btn_signin}</Link>
        </p>
      </div>
    </main>
  );
}
