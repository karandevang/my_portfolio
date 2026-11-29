import { Link, useLocation } from "react-router";
import { ArrowUp } from "lucide-react";
import { Logo } from "./Logo";

// Entries starting with "/" are separate pages; the rest are homepage sections.
const items = [["Home", "home"], ["Work", "work"], ["About", "/about"], ["Explore", "explore"], ["Journal", "/journal"], ["Contact", "/contact"]];

export function Footer() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <div className="foot-brand">
          <Logo size={24} />
          <strong>Karan Hassan Balarama</strong>
          <span className="foot-sep" />
          <span className="foot-tag">Software Engineer • Backend &amp; Distributed Systems</span>
        </div>
        <nav className="foot-links" aria-label="Footer">
          {items.map(([label, hash]) =>
            hash.startsWith("/") ? <Link key={label} to={hash}>{label}</Link>
              : onHome ? <a key={label} href={`#${hash}`}>{label}</a>
              : <Link key={label} to={{ pathname: "/", hash: `#${hash}` }}>{label}</Link>
          )}
        </nav>
        <button className="foot-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={18} /></button>
      </div>
    </footer>
  );
}
