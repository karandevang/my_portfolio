import { NavLink, useLocation } from "react-router";
import { Menu, X, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setIsOpen(false); }, [location.pathname]);
  const items = [
    { href: "/", label: "Home", route: true },
    { href: "/#work", label: "Work" },
    { href: "/#about", label: "About" },
    { href: "/#explore", label: "Explore" },
    { href: "/#contact", label: "Contact" },
  ];
  const links = (mobile = false) => items.map(item => item.route
    ? <NavLink key={item.label} to="/" end onClick={() => setIsOpen(false)} className={({isActive}) => "nav-item " + (isActive && location.pathname === "/" && location.hash === "" ? "active" : "")}>{item.label}</NavLink>
    : <a key={item.label} href={item.href} onClick={() => setIsOpen(false)} className="nav-item">{item.label}</a>);
  return <header className="site-header"><div className="nav-shell">
    <NavLink to="/" className="brand" onClick={() => setIsOpen(false)}><span className="brand-mark">K.</span><span>KARAN HASSAN BALARAMA<small>SOFTWARE ENGINEER</small></span></NavLink>
    <nav className="desktop-nav" aria-label="Main navigation">{links()}</nav>
    <div className="nav-right"><a href="https://github.com/karandevang" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/karanhb/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a className="nav-resume" href="https://raw.githubusercontent.com/karandevang/my_portfolio/main/src/imports/pasted_text/karan-resume.md" target="_blank" rel="noreferrer">Resume <span>↗</span></a></div>
    <button className="mobile-toggle" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen(v => !v)}>{isOpen ? <X/> : <Menu/>}</button>
  </div><AnimatePresence>{isOpen && <motion.div className="mobile-nav" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}>{links(true)}<div className="mobile-social"><a href="https://github.com/karandevang">GitHub</a><a href="https://www.linkedin.com/in/karanhb/">LinkedIn</a></div></motion.div>}</AnimatePresence></header>;
}
