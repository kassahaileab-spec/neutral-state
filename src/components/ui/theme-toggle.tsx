"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      aria-label={resolvedTheme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="grid h-10 w-10 place-items-center text-muted transition-colors hover:text-foreground"
    >
      {mounted && resolvedTheme === "light" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}