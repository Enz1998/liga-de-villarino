"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type SeasonYear = "2026" | "2025";

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  season: SeasonYear;
  setSeason: (season: SeasonYear) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [season, setSeason] = useState<SeasonYear>("2026");

  useEffect(() => {
    const saved = localStorage.getItem("liga-villarino-theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      document.documentElement.classList.toggle("dark", saved === "dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("liga-villarino-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, season, setSeason }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside ThemeProvider");
  }
  return ctx;
}
