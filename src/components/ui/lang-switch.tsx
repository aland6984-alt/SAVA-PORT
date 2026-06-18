"use client";

import { useI18n } from "@/components/providers/i18n-provider";
import { LANGS } from "@/lib/i18n/config";

export function LangSwitch() {
  const { lang, setLang } = useI18n();

  return (
    <div className="lang-switch">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={"lang-btn" + (lang === l.code ? " on" : "")}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
