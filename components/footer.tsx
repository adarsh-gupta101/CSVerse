import Link from "next/link";
import { siteConfig } from "@/site.config";
import { getTracks } from "@/lib/content";
import { Logo } from "./logo";

export function Footer() {
  const tracks = getTracks();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>{siteConfig.tagline}</p>
          <p className="footer-small">Free forever. Learn in any order, track progress locally in your browser.</p>
          {siteConfig.donate && (
            <p className="footer-small">
              Find it useful?{" "}
              <a className="footer-donate" href={siteConfig.donate} target="_blank" rel="noopener noreferrer">
                Buy me a coffee ☕
              </a>{" "}
              to help keep it free.
            </p>
          )}
        </div>
        <div className="footer-cols">
          {[tracks.slice(0, Math.ceil(tracks.length / 2)), tracks.slice(Math.ceil(tracks.length / 2))].map((col, i) => (
            <ul key={i}>
              {col.map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}`}>{t.title}</Link>
                </li>
              ))}
            </ul>
          ))}
          <ul>
            <li><Link href="/tracks">All tracks</Link></li>
            <li><Link href="/paths">Learning paths</Link></li>
            <li><Link href="/interview">Interview prep</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} {siteConfig.name}. Built for engineers, by engineers.</div>
    </footer>
  );
}
