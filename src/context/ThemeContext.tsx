"use client";

import {
  createContext, useContext, useState, useEffect, useCallback, ReactNode,
} from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be inside <ThemeProvider>");
  return ctx;
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
    // Dark CSS vars
    root.style.setProperty("--bg-hsl", "222 47% 4%");
    root.style.setProperty("--fg-hsl", "210 40% 98%");
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    // Light CSS vars — clean white/slate palette
    root.style.setProperty("--bg-hsl", "220 20% 98%");
    root.style.setProperty("--fg-hsl", "222 47% 8%");
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  /* Restore saved preference */
  useEffect(() => {
    const saved = (localStorage.getItem("reducateai_theme") as Theme) || "dark";
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("reducateai_theme", next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
