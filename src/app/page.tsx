import Link from "next/link";
import { CinematicBg } from "@/components/landing/cinematic-bg";
import { Logo } from "@/components/ui/logo";
import { LangSwitch } from "@/components/ui/lang-switch";
import { getServerDictionary } from "@/lib/i18n/server";

export default async function LandingPage() {
  const { dict } = await getServerDictionary();

  return (
    <main className="landing">
      <CinematicBg />
      <div className="landing-topbar">
        <LangSwitch />
      </div>
      <div className="landing-content rise">
        <Logo size={104} />
        <h1 className="landing-title">{dict.brand}</h1>
        <p className="muted landing-tagline">{dict.tagline}</p>
        <Link href="/login" className="btn-primary btn-lg">
          {dict.enter}
        </Link>
      </div>
    </main>
  );
}
