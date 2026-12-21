"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label="Tun/kunduz rejimini almashtirish"
      className="w-10 h-10 rounded-lg border border-white/10 hover:border-accent-orange transition flex items-center justify-center"
    >
      {theme === "dark" ? (
        <Sun className="w-4 h-4 text-accent-orange" />
      ) : (
        <Moon className="w-4 h-4 text-accent-orange" />
      )}
    </button>
  );
}
