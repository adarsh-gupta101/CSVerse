"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import clsx from "clsx";
import { DoneDot, TrackProgress } from "./progress";
import { Icon } from "./icons";

export type SidebarData = {
  slug: string;
  title: string;
  icon: string;
  color: string;
  modules: { title: string; lessons: { href: string; title: string }[] }[];
};

export function Sidebar({ track }: { track: SidebarData }) {
  const path = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const activeModule = track.modules.findIndex((m) => m.lessons.some((l) => l.href === path));
  const [closed, setClosed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    document.documentElement.classList.remove("nav-open");
    ref.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "center" });
  }, [path]);

  return (
    <>
      <div className="sidebar-backdrop" onClick={() => document.documentElement.classList.remove("nav-open")} />
      <aside className="sidebar" ref={ref} style={{ ["--track" as string]: track.color }}>
        <div className="sidebar-top">
          <Link href="/tracks" className="sidebar-back">
            <ChevronLeft size={14} /> All tracks
          </Link>
          <button className="icon-btn mobile-only" onClick={() => document.documentElement.classList.remove("nav-open")} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <Link href={`/${track.slug}`} className="sidebar-track">
          <span className="sidebar-track-icon">
            <Icon name={track.icon} size={18} />
          </span>
          <span>{track.title}</span>
        </Link>
        <TrackProgress hrefs={track.modules.flatMap((m) => m.lessons.map((l) => l.href))} color={track.color} compact />
        <nav className="sidebar-nav">
          {track.modules.map((m, mi) => {
            const isClosed = closed[mi] ?? false;
            return (
              <div key={m.title} className="sidebar-module">
                <button className={clsx("sidebar-module-title", mi === activeModule && "is-active")} onClick={() => setClosed((c) => ({ ...c, [mi]: !isClosed }))}>
                  <span>{m.title}</span>
                  <ChevronDown size={14} className={clsx("transition-transform", isClosed && "-rotate-90")} />
                </button>
                {!isClosed && (
                  <ul>
                    {m.lessons.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} data-active={l.href === path} className="sidebar-link">
                          <DoneDot href={l.href} />
                          <span>{l.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
