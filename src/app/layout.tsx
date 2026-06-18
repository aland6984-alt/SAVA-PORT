import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { I18nProvider } from "@/components/providers/i18n-provider";
import { getServerDictionary } from "@/lib/i18n/server";
import { dirFor } from "@/lib/i18n/config";
import { THEME_COOKIE, type Theme } from "@/lib/theme";

export const metadata: Metadata = {
  title: "SAVA Technical Institute",
  description: "Student & staff portal for SAVA Technical Institute.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang } = await getServerDictionary();
  const cookieStore = await cookies();
  const theme: Theme = cookieStore.get(THEME_COOKIE)?.value === "light" ? "light" : "dark";

  return (
    <html lang={lang} dir={dirFor(lang)} className={theme === "light" ? "theme-light" : undefined}>
      <body>
        <I18nProvider lang={lang}>{children}</I18nProvider>
      </body>
    </html>
  );
}
