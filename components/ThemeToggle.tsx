"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    window.dispatchEvent(new Event("themechange"));
    setTheme(next);
  };

  const nextLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={nextLabel}
      title={nextLabel}
      className={`group inline-flex items-center rounded-full border border-hairline bg-panel/70 text-slate shadow-sm backdrop-blur-md transition hover:border-signal hover:text-signal ${compact ? "h-9 w-9 justify-center" : "gap-2 px-3 py-2"}`}
    >
      {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
      {!compact && <span className="font-mono text-[9px] uppercase tracking-[.14em]">{theme === "dark" ? "Light" : "Dark"}</span>}
    </button>
  );
}
