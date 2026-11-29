import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export function Journal() {
  return (
    <section className="band journal">
      <div className="wrap">
        <p className="h-label">// ENGINEERING JOURNAL</p>
        <h1 className="h-title">Notes from the <span className="accent">engineering journey.</span></h1>
        <div className="journal-empty">
          <p className="journal-count">0 posts</p>
          <p>Nothing published yet. Write-ups on distributed task scheduling, edge inference, and lessons from building real software will appear here.</p>
          <Link className="pill pill-line pill-sm" to={{ pathname: "/", hash: "#work" }}>See the projects <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  );
}
