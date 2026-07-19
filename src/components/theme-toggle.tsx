"use client";

import { Moon, Sun } from "@phosphor-icons/react";

type ThemeToggleProps = {
  lightLabel: string;
  darkLabel: string;
};

export function ThemeToggle({ lightLabel, darkLabel }: ThemeToggleProps) {
  function toggleTheme() {
    const root = document.documentElement;
    const selectedTheme = root.dataset.theme;
    const systemIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = selectedTheme ? selectedTheme === "dark" : systemIsDark;
    const nextTheme = isDark ? "light" : "dark";

    root.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  }

  return (
    <button
      type="button"
      className="icon-button"
      data-testid="theme-toggle"
      aria-label={`${lightLabel} / ${darkLabel}`}
      title={`${lightLabel} / ${darkLabel}`}
      onClick={toggleTheme}
    >
      <span className="theme-icon theme-icon--sun">
        <Sun aria-hidden size={18} />
      </span>
      <span className="theme-icon theme-icon--moon">
        <Moon aria-hidden size={18} />
      </span>
    </button>
  );
}
