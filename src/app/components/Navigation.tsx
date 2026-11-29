import { Link, NavLink, useLocation } from "react-router";
import { Menu, X, Github, Linkedin, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { LINKS } from "../links";

const items = [
  { label: "Home", hash: "home" },
  { label: "Work", hash: "work" },
  { label: "About", to: "/about" },
  { label: "Explore", hash: "explore" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled) return;
    // Highlight the last homepage section whose top has passed just below the nav bar.
    // About and Contact have their own pages, so their homepage sections highlight nothing.
    const map: [string, string][] = [["home", "home"], ["philosophy", "home"], ["work", "work"], ["explore", "explore"], ["about", ""], ["contact", ""]];
    const update = () => {
      let current = "home";
      for (const [id, nav] of map) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = nav;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled]);
  return active;
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const active = useActiveSection(onHome);
  useEffect(() => setOpen(false), [pathname]);

  const links = items.map((it) => {
    if (it.to) {
      return <NavLink key={it.label} to={it.to} className={({ isActive }) => "nl" + (isActive ? " on" : "")} onClick={() => setOpen(false)}>{it.label}</NavLink>;
    }
    const isOn = onHome && active === it.hash;
    return onHome
      ? <a key={it.label} href={`#${it.hash}`} className={"nl" + (isOn ? " on" : "")} onClick={() => setOpen(false)}>{it.label}</a>
      : <Link key={it.label} to={{ pathname: "/", hash: `#${it.hash}` }} className="nl" onClick={() => setOpen(false)}>{it.label}</Link>;
  });

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="nav-brand" aria-label="Karan Hassan Balarama, home"><Logo /><span>Karan Hassan Balarama</span></Link>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <div className="nav-right">
          <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          <a className="nav-resume" href={LINKS.resume} target="_blank" rel="noreferrer">Resume <Download size={15} /></a>
        </div>
        <button className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="nav-mobile">
          {links}
          <div className="nav-mobile-row">
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={LINKS.resume} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </div>
      )}
    </header>
  );
}
