"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PlayCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export function ContinueLearning() {
  const [last, setLast] = useState<{ href: string; title: string } | null>(null);
  useEffect(() => {
    try {
      const v = localStorage.getItem(`${siteConfig.storageKey}:last`);
      if (v) setLast(JSON.parse(v));
    } catch {}
  }, []);
  if (!last) return null;
  return (
    <Link href={last.href} className="continue">
      <PlayCircle size={18} />
      <span>
        Continue where you left off: <b>{last.title}</b>
      </span>
    </Link>
  );
}
