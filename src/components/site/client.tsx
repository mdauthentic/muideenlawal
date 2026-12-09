"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { pillSmall, quiet } from "./styles";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  // The label is driven by CSS so server and client markup always match.
  return (
    <button
      type="button"
      onClick={toggle}
      className={`${quiet} ${pillSmall} cursor-pointer`}
    >
      <span className="sr-only">Switch to </span>
      <span className="light:hidden">Light</span>
      <span className="hidden light:inline">Dark</span>
      <span className="sr-only"> theme</span>
    </button>
  );
}

export function BackToTop({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`inline-flex cursor-pointer items-center gap-1 ${className}`}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
    >
      Back to top
      <ArrowUp aria-hidden="true" strokeWidth={1.5} className="size-3" />
    </button>
  );
}

/** Pressing Escape on a detail page returns home. */
export function EscapeToHome() {
  const router = useRouter();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) router.push("/");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [router]);
  return null;
}
