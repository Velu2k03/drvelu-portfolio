"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
export function Theme({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      defaultTheme="light"
      enableSystem={false}
      attribute="data-theme"
    >
      {children}
    </ThemeProvider>
  );
}
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      id="theme"
      aria-label="Toggle color theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Moon className="moon" />
      <Sun className="sun" />
    </button>
  );
}
