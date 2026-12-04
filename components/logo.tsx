import Link from "next/link";
import { siteConfig } from "@/site.config";

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <Link href="/" className="logo" aria-label={`${siteConfig.name} home`}>
      <span className="logo-mark" style={{ width: size, height: size }}>
        <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6366f1" />
              <stop offset="0.55" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="9" fill="url(#lg)" />
          <ellipse cx="16" cy="16" rx="12" ry="5" fill="none" stroke="white" strokeOpacity=".35" strokeWidth="1.2" transform="rotate(-25 16 16)" />
          <text x="16" y="17.2" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={siteConfig.logoMark.length > 2 ? 9 : 12} fontWeight="800" fontFamily="var(--font-sans), system-ui">
            {siteConfig.logoMark}
          </text>
        </svg>
      </span>
      <span className="logo-text">{siteConfig.name}</span>
    </Link>
  );
}
