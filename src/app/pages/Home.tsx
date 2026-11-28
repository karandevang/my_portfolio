import { motion } from "motion/react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Cpu, Network, Workflow, Code2, Layers3, Sparkles, MapPin, ExternalLink,
  Server, Database, Smartphone, Zap, Terminal, GitBranch, Globe2
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65, ease: "easeOut" as const }
};

const philosophy = [
  { icon: Network, number: "01", title: "Think beyond the code", copy: "I look at the whole system: how components communicate, where bottlenecks form, and what happens when things fail." },
  { icon: Workflow, number: "02", title: "Build to solve problems", copy: "Technology is a tool. I care about useful outcomes, thoughtful trade-offs, and software that works in the real world." },
  { icon: Sparkles, number: "03", title: "Never stop exploring", copy: "I stay curious across backend engineering, distributed computing, edge AI, and the ideas shaping what comes next." }
];

const experience = [
  { date: "SEP 2026 — NOW", role: "Associate Systems Analyst", company: "UMass Lowell", detail: "Building and connecting enterprise workflows across .NET, DocuSign, Softdocs and Salesforce." },
  { date: "OCT 2025 — MAY 2026", role: "Enterprise Applications Intern", company: "UMass Lowell", detail: "Automated document reconciliation and supported enterprise application integrations." },
  { date: "JUN — AUG 2025", role: "Full-Stack Developer", company: "Zero to 1", detail: "Built asynchronous event pipelines and metadata-driven product experiences." },
  { date: "AUG 2022 — JUL 2024", role: "Software Engineer", company: "SpurTree Technologies", detail: "Shipped distributed notification services and high-throughput .NET APIs for production systems." }
];

const stack = ["Python", "Java", "C#", "Go", "TypeScript", "FastAPI", "Spring Boot", ".NET", "Kafka", "GCP Pub/Sub", "PostgreSQL", "Redis", "Docker", "Kubernetes"];
const exploring = ["Distributed systems", "Edge AI", "On-device inference", "Event-driven architecture"];
const curious = ["AI infrastructure", "Decentralized compute", "Robotics & automation", "Human-centered tools"];

function NetworkVisual() {
  return (
    <div className="network-visual" aria-label="Abstract distributed systems network illustration">
      <div className="network-grid" />
      <div className="network-orbit orbit-one" /><div className="network-orbit orbit-two" /><div className="network-orbit orbit-three" />
      <svg className="network-lines" viewBox="0 0 560 500" role="img" aria-hidden="true">
        <path d="M280 245 L135 115 L75 245 L155 365 L280 245 L425 115 L490 245 L405 365 Z" />
        <path d="M135 115 L425 115 M75 245 L490 245 M155 365 L405 365 M135 115 L155 365 M425 115 L405 365" />
        <path d="M280 245 L280 55 M280 245 L280 445 M75 245 L280 55 L490 245 L280 445 Z" />
      </svg>
      <div className="core-node"><div className="core-ring"><Network size={31} /></div><span>SYSTEM CORE</span><small>distributed · resilient · adaptive</small></div>
      <div className="float-node node-api"><Server size={16} /><span>Scalable systems</span></div>
      <div className="float-node node-edge"><Cpu size={16} /><span>Edge computing</span></div>
      <div className="float-node node-ai"><Sparkles size={16} /><span>AI & emerging tech</span></div>
      <div className="float-node node-data"><Database size={16} /><span>Reliable infrastructure</span></div>
      <div className="visual-caption"><span className="live-dot" /> SYSTEMS IN MOTION <span>·</span> 01 / 04</div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

export function Home() {
  return (
    <div className="portfolio-home">
      <section className="hero-section" id="home">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <div className="eyebrow"><span className="live-dot" /> OPEN TO INTERESTING ENGINEERING PROBLEMS</div>
            <p className="hero-kicker">SOFTWARE ENGINEER <span> / </span> BACKEND & DISTRIBUTED SYSTEMS</p>
            <h1>I build systems.<br />I explore technology.<br /><em>I engineer what comes next.</em></h1>
            <p className="hero-description">I’m Karan Hassan Balarama — a software engineer who enjoys turning complex problems into reliable, thoughtful systems. From backend architecture to emerging technology, I build with curiosity and purpose.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowRight size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/karandevang" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/karanhb/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href="https://raw.githubusercontent.com/karandevang/my_portfolio/main/src/imports/pasted_text/karan-resume.md" target="_blank" rel="noreferrer"><ArrowDownRight size={17} /> Resume</a>
            </div>
          </motion.div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .15 }}>
            <NetworkVisual />
          </motion.div>
        </div>
        <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>LOWELL, MA · USA</span></div>
      </section>

      <section className="philosophy-section section-pad">
        <div className="container">
          <motion.div {...fadeUp} className="section-heading">
            <SectionLabel>THE WAY I THINK</SectionLabel>
            <h2>Engineering is more than<br /><span>writing code.</span></h2>
            <p>Good software starts with the right questions — and gets better with every iteration.</p>
          </motion.div>
          <div className="philosophy-grid">
            {philosophy.map((item, i) => {
              const Icon = item.icon;
              return <motion.article {...fadeUp} transition={{ ...fadeUp.transition, delay: i * .1 }} className="philosophy-card" key={item.number}>
                <div className="card-topline"><span>{item.number} / 03</span><Icon size={21} /></div>
                <h3>{item.title}</h3><p>{item.copy}</p><div className="card-corner" />
              </motion.article>;
            })}
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="container">
          <motion.div {...fadeUp} className="section-heading heading-row">
            <div><SectionLabel>SELECTED ENGINEERING</SectionLabel><h2>Things I’ve <span>built.</span></h2></div>
            <a className="text-link" href="/projects">View all projects <ArrowUpRight size={16} /></a>
          </motion.div>
          <div className="project-grid">
            <motion.article {...fadeUp} className="project-card project-depin">
              <div className="project-art depin-art">
                <div className="art-label">01 — DISTRIBUTED COMPUTE</div>
                <div className="depin-network"><div className="depin-hub"><Cpu size={27} /><b>DEPIN</b><small>task coordinator</small></div><span className="depin-device d1"><Smartphone /></span><span className="depin-device d2"><Smartphone /></span><span className="depin-device d3"><Smartphone /></span><span className="depin-device d4"><Smartphone /></span><i className="depin-link l1"/><i className="depin-link l2"/><i className="depin-link l3"/><i className="depin-link l4"/></div>
                <span className="art-foot">EDGE WORKERS <span>●</span> TASK ROUTING <span>●</span> INFERENCE</span>
              </div>
              <div className="project-content"><div className="project-meta"><span>PERSONAL PROJECT</span><span>2026 — PRESENT</span></div><h3>DepinDot</h3><p>A distributed AI computing marketplace that turns idle Android devices into edge workers for batch inference — exploring a more accessible model for compute.</p><div className="tag-row"><span>Go</span><span>Kotlin</span><span>TensorFlow Lite</span><span>PostgreSQL</span></div><a className="project-link" href="https://github.com/karandevang" target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={16}/></a></div>
            </motion.article>
            <motion.article {...fadeUp} className="project-card project-baker">
              <div className="project-art baker-art">
                <div className="art-label">02 — FULL-STACK PLATFORM</div>
                <div className="baker-window"><div className="window-bar"><span/><span/><span/><small>BAKERSTACK / OPERATIONS</small></div><div className="baker-body"><div className="baker-side"><b>B.</b><i/><i/><i/><i/></div><div className="baker-main"><small>INVENTORY OVERVIEW</small><strong>Warehouse network</strong><div className="baker-stats"><i/><i/><i/></div><div className="baker-map"><span/><span/><span/><span/><b>●</b></div></div></div></div>
                <span className="art-foot">B2B COMMERCE <span>●</span> GEOLOCATION <span>●</span> API DESIGN</span>
              </div>
              <div className="project-content"><div className="project-meta"><span>PERSONAL PROJECT</span><span>2026 — PRESENT</span></div><h3>BakerStack</h3><p>A B2B bakery-supply platform with a FastAPI backend, geospatial warehouse discovery, and a modern React experience designed around real operational workflows.</p><div className="tag-row"><span>FastAPI</span><span>React</span><span>PostgreSQL / PostGIS</span><span>SQLAlchemy</span></div><a className="project-link" href="https://github.com/karandevang" target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={16}/></a></div>
            </motion.article>
          </div>
          <motion.div {...fadeUp} className="experience-strip"><div className="experience-icon"><Layers3 size={22}/></div><div><span>PROFESSIONAL EXPERIENCE</span><h3>Production systems. Real users. Measurable outcomes.</h3><p>Distributed notifications serving 500K+ users · 99.9% uptime SLA · event-driven services · enterprise integrations.</p></div><a href="/about" aria-label="Read about my experience"><ArrowUpRight/></a></motion.div>
        </div>
      </section>

      <section className="explore-section section-pad" id="explore">
        <div className="container explore-layout">
          <motion.div {...fadeUp} className="explore-intro"><SectionLabel>ALWAYS IN MOTION</SectionLabel><h2>Curiosity keeps<br /><span>me building.</span></h2><p>My toolkit evolves with the problems I take on. Here’s how I think about the technologies around me — grounded in what I’ve built, what I’m learning, and what I want to understand next.</p><div className="radar"><div className="radar-ring r1"/><div className="radar-ring r2"/><div className="radar-ring r3"/><div className="radar-cross x1"/><div className="radar-cross x2"/><span className="radar-point p1"/><span className="radar-point p2"/><span className="radar-point p3"/><span className="radar-point p4"/><span className="radar-core"/></div><div className="radar-legend"><span><i className="legend-dot green"/> Hands-on</span><span><i className="legend-dot blue"/> Exploring</span><span><i className="legend-dot muted"/> Curious</span></div></motion.div>
          <div className="explore-columns">
            <motion.div {...fadeUp} className="explore-column"><div className="explore-number">01</div><h3>What I build with</h3><p>Tools I’ve used to ship software and solve production problems.</p><div className="explore-tags">{stack.map(x=><span key={x}>{x}</span>)}</div></motion.div>
            <motion.div {...fadeUp} className="explore-column"><div className="explore-number blue">02</div><h3>What I’m exploring</h3><p>Areas I’m actively learning through experiments and projects.</p><ul>{exploring.map(x=><li key={x}><span className="list-dot blue-dot"/>{x}</li>)}</ul></motion.div>
            <motion.div {...fadeUp} className="explore-column"><div className="explore-number muted">03</div><h3>What I’m curious about</h3><p>Ideas that keep me asking questions about the future of software.</p><ul>{curious.map(x=><li key={x}><span className="list-dot muted-dot"/>{x}</li>)}</ul></motion.div>
          </div>
        </div>
      </section>

      <section className="journey-section section-pad" id="about">
        <div className="container journey-layout">
          <motion.div {...fadeUp} className="journey-main"><SectionLabel>THE PATH SO FAR</SectionLabel><h2>Learning by <span>building.</span></h2><p className="journey-lead">A few chapters in a journey shaped by curiosity, collaboration, and a steady appetite for difficult problems.</p>
            <div className="timeline">{experience.map((item,i)=><div className="timeline-item" key={item.company+item.date}><div className="timeline-marker">{i===0?<span/>:null}</div><div className="timeline-date">{item.date}</div><div className="timeline-info"><h3>{item.role}</h3><b>{item.company}</b><p>{item.detail}</p></div></div>)}</div>
          </motion.div>
          <motion.aside {...fadeUp} className="about-card"><div className="about-visual"><div className="about-monogram">K<span>H</span></div><div className="about-orbit ao1"/><div className="about-orbit ao2"/><span className="about-coordinate">42°38' N / 71°19' W</span></div><div className="about-card-content"><SectionLabel>A LITTLE ABOUT ME</SectionLabel><h3>Engineer by craft.<br/><span>Explorer by nature.</span></h3><p>I’m drawn to the space where solid engineering meets new possibilities. I enjoy understanding how things work, building tools that make a difference, and learning whatever the next challenge demands.</p><div className="about-location"><MapPin size={15}/> Lowell, Massachusetts</div><a href="/about" className="text-link">More about me <ArrowUpRight size={16}/></a></div></motion.aside>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="container">
          <motion.div {...fadeUp} className="contact-panel"><div className="contact-glow"/><div className="contact-content"><SectionLabel>HAVE SOMETHING IN MIND?</SectionLabel><h2>Have an interesting<br/><span>engineering problem?</span></h2><p>I’d love to hear about it. Let’s talk about systems, ideas, and what we could build next.</p><a className="button button-primary" href="mailto:karanhbkeerthi@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></div><div className="contact-links"><a href="mailto:karanhbkeerthi@gmail.com"><Mail size={18}/><span><small>EMAIL</small>karanhbkeerthi@gmail.com</span><ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/karanhb/" target="_blank" rel="noreferrer"><Linkedin size={18}/><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={16}/></a><a href="https://github.com/karandevang" target="_blank" rel="noreferrer"><Github size={18}/><span><small>GITHUB</small>Explore my code</span><ArrowUpRight size={16}/></a></div></motion.div>
        </div>
      </section>
      <footer className="site-footer"><div className="container footer-inner"><a href="#home" className="footer-brand"><span>K.</span> KARAN HASSAN BALARAMA</a><p>Designed with intention. Built with curiosity.</p><a href="#home">BACK TO TOP ↑</a></div></footer>
    </div>
  );
}
