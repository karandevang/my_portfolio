import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowDown, Download, Box, Zap, Rocket, Mail, Github, Linkedin } from "lucide-react";
import { HeroVisual } from "../components/HeroVisual";
import { DepinArt, BakerArt, TechRadar } from "../components/HomeArt";
import { LINKS } from "../links";

const philosophy = [
  { n: "01", Icon: Box, title: ["Think Beyond", "the Code"], copy: "I enjoy understanding the architecture behind software: how components communicate, how systems scale." },
  { n: "02", Icon: Zap, title: ["Build to Solve", "Problems"], copy: "Technology is a tool, not an identity. I enjoy selecting the right tools and turning complex ideas into solutions." },
  { n: "03", Icon: Rocket, title: ["Never Stop", "Exploring"], copy: "Software evolves constantly. I believe in staying curious, learning new technologies, and adapting to what’s next." },
];

const radarColumns = [
  { tone: "g", title: "What I Build With", rows: ["Python • Go • Java • C#", "FastAPI • Spring Boot", "PostgreSQL • Kubernetes"] },
  { tone: "b", title: "What I’m Exploring", rows: ["AI Agents • LLMs", "Edge Computing", "Robotics Software"] },
  { tone: "p", title: "What I’m Curious About", rows: ["Autonomous Systems", "Next-Gen Computing", "Intelligent Infrastructure"] },
];

const timeline = [
  { when: "Sep 2026 to Present", org: "UMass Lowell", role: "Associate Systems Analyst" },
  { when: "May 2026", org: "UMass Lowell", role: "MS in Computer Science" },
  { when: "Oct 2025 to May 2026", org: "UMass Lowell", role: "Enterprise Applications Intern" },
];

function Label({ children }: { children: string }) {
  return <p className="h-label">// {children}</p>;
}

function Portrait() {
  // Photo lives at public/portrait.webp (transparent cutout). Falls back to a monogram if missing.
  const [failed, setFailed] = useState(false);
  return (
    <div className="portrait">
      <span className="portrait-stripe s1" /><span className="portrait-stripe s2" /><span className="portrait-stripe s3" />
      {failed ? (
        <div className="portrait-fallback" aria-hidden="true">KB</div>
      ) : (
        <img src={`${import.meta.env.BASE_URL}portrait.webp`} alt="Karan Hassan Balarama" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">&gt; Software Engineer</p>
            <h1 className="hero-title">
              <span>I build systems.</span>
              <span>I explore technology.</span>
              <span className="accent">I engineer what comes next.</span>
            </h1>
            <p className="hero-sub">Software Engineer | Backend &amp; Distributed Systems</p>
            <p className="hero-text">Passionate about building reliable software, understanding complex systems, and exploring technologies that push engineering forward.</p>
            <div className="hero-actions">
              <a className="pill pill-solid" href="#work">Explore My Work <ArrowRight size={16} /></a>
              <a className="pill pill-line" href="#contact">Get in Touch</a>
              <a className="pill pill-text" href={LINKS.resume} target="_blank" rel="noreferrer">Download Resume <Download size={16} /></a>
            </div>
          </div>
          <HeroVisual />
        </div>
        <a className="scroll-cue" href="#philosophy">Scroll to explore <ArrowDown size={14} /></a>
      </section>

      {/* PHILOSOPHY */}
      <section className="band" id="philosophy">
        <div className="wrap split">
          <div className="split-intro">
            <Label>ENGINEERING PHILOSOPHY</Label>
            <h2 className="h-title">How I think<br />about <span className="accent">engineering.</span></h2>
            <p className="h-text">A systems thinker. A problem solver. A lifelong learner.<br />I approach technology with curiosity, build with purpose, and never stop exploring.</p>
            <span className="h-rule" />
          </div>
          <div className="pillars">
            {philosophy.map(({ n, Icon, title, copy }) => (
              <article key={n} className="pillar">
                <div className="pillar-top"><span className="pillar-n">{n}</span><Icon size={28} strokeWidth={1.6} /></div>
                <h3>{title[0]}<br />{title[1]}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="band" id="work">
        <div className="wrap split">
          <div className="split-intro">
            <Label>FEATURED PROJECTS</Label>
            <h2 className="h-title">Engineering<br />in <span className="accent">action.</span></h2>
            <p className="h-text">Real-world systems, thoughtful<br />design, and scalable solutions.</p>
            <Link className="pill pill-line pill-sm" to="/projects">View All Projects <ArrowRight size={14} /></Link>
          </div>
          <div className="projects">
            <article className="project">
              <div className="project-copy">
                <p className="project-cat">Distributed Systems</p>
                <h3>DepinDot</h3>
                <p className="project-text">An edge inference platform that transforms idle Android devices into compute workers.</p>
                <p className="project-tech"><b>Tech:</b> Go • Kotlin • Android • TensorFlow Lite</p>
                <Link className="project-link" to="/projects">Learn More <ArrowRight size={14} /></Link>
              </div>
              <DepinArt />
            </article>
            <article className="project">
              <div className="project-copy">
                <p className="project-cat">Full-Stack • Geospatial</p>
                <h3>BakerStack</h3>
                <p className="project-text">A bakery supply chain platform for inventory, logistics, and delivery management.</p>
                <p className="project-tech"><b>Tech:</b> Python • React • PostgreSQL</p>
                <Link className="project-link" to="/projects">Learn More <ArrowRight size={14} /></Link>
              </div>
              <BakerArt />
            </article>
          </div>
        </div>
      </section>

      {/* TECH EXPLORATION */}
      <section className="band" id="explore">
        <div className="wrap tech">
          <div className="split-intro">
            <Label>TECH EXPLORATION</Label>
            <h2 className="h-title">Beyond the<br />current <span className="accent">stack.</span></h2>
            <p className="h-text">A curious engineer, always exploring<br />new technologies and possibilities.</p>
            <Link className="pill pill-line pill-sm" to="/about">Explore My Tech Radar <ArrowRight size={14} /></Link>
          </div>
          <TechRadar />
          <div className="radar-cols">
            {radarColumns.map((c) => (
              <div key={c.title} className={`radar-col tone-${c.tone}`}>
                <h3><span className="dot" />{c.title}</h3>
                <ul>{c.rows.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY + ABOUT */}
      <section className="band band-duo" id="about">
        <div className="wrap duo">
          <div className="duo-journey">
            <div className="split-intro">
              <Label>MY JOURNEY</Label>
              <h2 className="h-title">My engineering<br /><span className="accent">journey.</span></h2>
              <p className="h-text">Continuous learning. Growing impact.</p>
              <Link className="pill pill-line pill-sm" to="/about">View Full Timeline <ArrowRight size={14} /></Link>
            </div>
            <ol className="tl">
              {timeline.map((t) => (
                <li key={t.when + t.role}>
                  <p className="tl-when">{t.when}</p>
                  <p className="tl-org">{t.org}</p>
                  <p className="tl-role">{t.role}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="duo-about">
            <div className="about-copy">
              <Label>ABOUT ME</Label>
              <h2 className="h-title">The person behind<br />the systems.</h2>
              <p className="h-text">I have always been fascinated by how things work beneath the surface. My journey has taken me through backend systems, distributed computing, and emerging technologies, and I’m just getting started.</p>
              <Link className="pill pill-line pill-sm" to="/about">Learn More About Me <ArrowRight size={14} /></Link>
            </div>
            <Portrait />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="wrap contact" id="contact">
        <div className="contact-panel">
          <svg className="contact-hills" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 160 L0 110 L120 80 L230 100 L360 60 L480 92 L600 70 L720 98 L860 58 L980 90 L1100 72 L1200 88 L1200 160 Z" fill="#141c22" />
            <path d="M0 160 L0 130 L160 112 L300 128 L460 106 L640 126 L820 108 L1000 126 L1200 112 L1200 160 Z" fill="#10171c" />
          </svg>
          <div className="contact-copy">
            <h2>Have an interesting engineering problem?</h2>
            <p>I’m always interested in exploring new ideas, building meaningful software,<br />and connecting with people who are passionate about technology.</p>
          </div>
          <div className="contact-actions">
            <a className="cbtn" href={`mailto:${LINKS.email}`}><Mail size={18} /> Email Me</a>
            <a className="cbtn" href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a className="cbtn" href={LINKS.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a className="cbtn cbtn-solid" href={LINKS.resume} target="_blank" rel="noreferrer">Download Resume <Download size={16} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
