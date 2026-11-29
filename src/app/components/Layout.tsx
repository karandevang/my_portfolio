import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function Layout() {
  const { pathname, hash } = useLocation();
  // Scroll to the section in the URL after route changes, otherwise to the top.
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return <div className="site-shell"><Navigation /><main><Outlet /></main><Footer /></div>;
}
