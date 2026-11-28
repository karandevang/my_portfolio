import { Outlet } from "react-router";
import { Navigation } from "./Navigation";

export function Layout() {
  return <div className="site-shell"><Navigation /><main><Outlet /></main></div>;
}
