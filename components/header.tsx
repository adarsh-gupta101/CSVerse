import Link from "next/link";
import { Coffee } from "lucide-react";
import { Logo } from "./logo";
import { SearchButton } from "./search";
import { ThemeToggle } from "./theme";
import { siteConfig } from "@/site.config";
import { MobileNavButton } from "./mobile-nav";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <MobileNavButton />
        <Logo />
        <nav className="main-nav">
          <Link href="/tracks">Tracks</Link>
          <Link href="/paths">Learning paths</Link>
          <Link href="/patterns">Coding patterns</Link>
          <Link href="/interview">Interview prep</Link>
        </nav>
        <div className="header-right">
          <SearchButton />
          {siteConfig.donate && (
            <a className="donate-btn" href={siteConfig.donate} target="_blank" rel="noopener noreferrer" aria-label="Support CSverse: buy me a coffee">
              <Coffee size={16} aria-hidden />
              <span className="donate-btn-text">Support</span>
            </a>
          )}
          {siteConfig.github && (
            <a className="icon-btn" href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="Source code">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
                <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5Z" />
              </svg>
            </a>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
