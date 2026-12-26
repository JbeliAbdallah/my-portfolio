"use client";

import { FaMoon, FaSun } from "react-icons/fa6";

export default function ThemeToggle() {
  function switchTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";

    root.dataset.theme = theme;

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-line transition-colors hover:border-teal hover:text-teal"
    >
      <FaMoon aria-hidden className="theme-moon h-4 w-4" />
      <FaSun aria-hidden className="theme-sun h-5 w-5" />
    </button>
  );
}
