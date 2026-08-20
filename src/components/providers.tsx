"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </NextThemesProvider>
  );
}

export { ThemeToggle };