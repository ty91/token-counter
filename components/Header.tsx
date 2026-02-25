"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

function getPreferredTheme() {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("theme");
  if (stored) return stored === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribeHydration() {
  return () => {};
}

export default function Header() {
  const mounted = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const [dark, setDark] = useState(getPreferredTheme);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark, mounted]);

  const toggle = useCallback(() => setDark((d) => !d), []);

  if (!mounted) {
    return <header className="h-20 border-b border-zinc-100 dark:border-zinc-900" />;
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-900 transition-colors duration-300">
      <div className="w-full max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-lg bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center font-mono text-sm font-bold shadow-sm">
            tc
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-wide text-zinc-900 dark:text-zinc-100">
              Token Counter
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Anthropic Workspace
            </span>
          </div>
        </div>
        <button
          onClick={toggle}
          className="p-2.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-zinc-500 dark:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800"
          aria-label="Toggle theme"
        >
          {dark ? (
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          )}
        </button>
      </div>
    </header>
  );
}
