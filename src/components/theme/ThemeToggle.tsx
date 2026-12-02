"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  variant?: "icon" | "segmented";
}

export function ThemeToggle({ className, variant = "icon" }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn("h-8 w-8 rounded-full border border-border bg-card/60", className)} />
    );
  }

  if (variant === "segmented") {
    return (
      <div className={cn("inline-flex items-center p-1 rounded-xl bg-atelier-100 border border-border shadow-subtle gap-1", className)}>
        <button
          type="button"
          onClick={() => setTheme("light")}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
            theme === "light"
              ? "bg-card text-foreground shadow-subtle font-semibold"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sun className="h-3.5 w-3.5 text-accent" />
          <span>Light</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("dark")}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
            theme === "dark"
              ? "bg-card text-foreground shadow-subtle font-semibold"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Moon className="h-3.5 w-3.5 text-accent" />
          <span>Dark</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("system")}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
            theme === "system"
              ? "bg-card text-foreground shadow-subtle font-semibold"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Laptop className="h-3.5 w-3.5 text-muted-foreground" />
          <span>System</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "h-8 w-8 rounded-full border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center text-foreground/80 hover:text-foreground hover:border-accent transition-all shadow-subtle focus:outline-none focus:ring-1 focus:ring-accent",
        className
      )}
      title={`Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`}
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="h-3.5 w-3.5 text-accent animate-in spin-in-90 duration-300" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-accent animate-in spin-in-90 duration-300" />
      )}
    </button>
  );
}
