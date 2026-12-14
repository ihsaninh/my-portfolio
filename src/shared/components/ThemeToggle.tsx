"use client";

import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

import { useHydrated } from "@/src/shared/hooks/useHydrated";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useHydrated();

  const current = (resolvedTheme ?? theme ?? "system") as
    | "light"
    | "dark"
    | "system";
  const isDark = current === "dark";

  const toggle = () => setTheme(isDark ? "light" : "dark");

  const targetMode = isDark ? "light" : "dark";

  const ariaLabel = mounted
    ? `Switch to ${targetMode} mode`
    : "Toggle color mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="nav-link w-11 justify-center px-0! text-xl"
    >
      {mounted && isDark ? <FiSun aria-hidden /> : <FiMoon aria-hidden />}
    </button>
  );
}
