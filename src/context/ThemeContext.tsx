import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Theme = "default" | "cyberpunk" | "comic" | "swiss" | "ikeda";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const THEME_KEY = "taiex-theme";
const FALLBACK_THEME: Theme = "default";
const ALL_THEMES: Theme[] = ["default", "cyberpunk", "comic", "swiss", "ikeda"];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && ALL_THEMES.includes(value as Theme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return FALLBACK_THEME;
    const saved = window.localStorage.getItem(THEME_KEY);
    return isTheme(saved) ? saved : FALLBACK_THEME;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_KEY, theme);
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
