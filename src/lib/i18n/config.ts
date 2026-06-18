export type Lang = "en" | "ku" | "ar";

export const LANGS: { code: Lang; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "ku", label: "KU", dir: "rtl" },
  { code: "ar", label: "AR", dir: "rtl" },
];

export const DEFAULT_LANG: Lang = "en";
export const LANG_COOKIE = "sava_lang";

export function isLang(value: string | undefined): value is Lang {
  return value === "en" || value === "ku" || value === "ar";
}

export function dirFor(lang: Lang): "ltr" | "rtl" {
  return LANGS.find((l) => l.code === lang)?.dir ?? "ltr";
}
