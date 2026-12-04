"use client";
import { Menu } from "lucide-react";

/** Opens the lesson sidebar drawer (on lesson pages) or the global nav. */
export function MobileNavButton() {
  return (
    <button type="button" className="icon-btn mobile-only" aria-label="Open navigation" onClick={() => document.documentElement.classList.toggle("nav-open")}>
      <Menu size={18} />
    </button>
  );
}
