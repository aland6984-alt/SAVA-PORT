"use client";

import { useState } from "react";
import { THEME_COOKIE, type Theme } from "@/lib/theme";

export function ThemeToggle({ initialTheme }: { initialTheme: Theme }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000`;
    document.documentElement.classList.toggle("theme-light", next === "light");
    setTheme(next);
  }

  return (
    <button type="button" onClick={toggle} className="btn-ghost btn-icon" aria-label="Toggle theme">
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
