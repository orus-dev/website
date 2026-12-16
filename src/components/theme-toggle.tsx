"use client";

import { Icon } from "./icon";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("orus-theme", next);
  } catch {
    // Storage can be disabled. The current page still switches themes.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="-mr-2.5 p-2.5 hover:text-primary max-[461px]:-ml-2"
    >
      <span className="light:hidden">
        <Icon name="sun" />
        <span className="sr-only">Use light theme</span>
      </span>
      <span className="hidden light:block">
        <Icon name="moon" />
        <span className="sr-only">Use dark theme</span>
      </span>
    </button>
  );
}
