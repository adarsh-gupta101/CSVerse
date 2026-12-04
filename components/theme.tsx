"use client";
import { ThemeProvider as NextThemes, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { useMounted } from "./progress";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const m = useMounted();
  const dark = m && resolvedTheme === "dark";
  return (
    <button type="button" className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(dark ? "light" : "dark")}>
      {m ? dark ? <Sun size={17} /> : <Moon size={17} /> : <span style={{ width: 17, height: 17 }} />}
    </button>
  );
}
