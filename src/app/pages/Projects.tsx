import { motion } from "motion/react";
import { ArrowUpRight, Github, Award, Cpu, BrainCircuit, Activity, Camera } from "lucide-react";

type Project = { title: string; subtitle: string; description: string; image: string; alt: string; tags: string[]; period: string; recognition?: string; icon: typeof Cpu; featured?: boolean; repo?: string };

const projects: Project[] = [
  {
    title: "DepinDot",
    subtitle: "Distributed AI computing marketplace",
    description: "A two-sided computing marketplace built around idle Android devices as edge workers. The Go backend hands out tasks over REST with timed leases, requeues work when a phone drops off, and stores everything in PostgreSQL; the Android worker app uses Kotlin and TensorFlow Lite for on-device inference with Green-Zone scheduling.",
    image: "https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?auto=format&fit=crop&w=1400&q=85",
    alt: "Abstract connected computing infrastructure",
    tags: ["Go", "Gin", "Kotlin", "Android", "TensorFlow Lite", "PostgreSQL"],
    repo: "https://github.com/karandevang/depindot-backend",
    period: "2026 to Present",
    recognition: "Semi-finalist · DifferenceMaker $50K Challenge · Apr 2026",
    icon: Cpu,
    featured: true
  },
  {
    title: "BakerStack",
    subtitle: "B2B bakery-supply commerce platform",
    description: "A full-stack B2B e-commerce platform for bakery supplies in India, with a React and TypeScript frontend and a FastAPI backend serving 40+ endpoints. Includes JWT authentication, SQLAlchemy, PostgreSQL, and an accessible component system built with Tailwind CSS and Radix UI.",
    image: "https://images.unsplash.com/photo-1620039423210-439be0d2b3cd?auto=format&fit=crop&w=1400&q=85",
    alt: "Bakery production and supply operations",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS", "Radix UI"],
    period: "2026 to Present",
    icon: Activity,
    featured: true
  },
  {
    title: "Hate Speech Detection",
    subtitle: "BERT with syntactic feature fusion",
    description: "A hybrid NLP model combining BERT semantic embeddings with spaCy-derived syntactic features for classification on a highly imbalanced dataset. Weighted loss and precision-recall threshold tuning improved F1 by 30% over the BERT-only baseline, reaching 79% balanced accuracy and 0.48 F1.",
    image: "https://images.unsplash.com/photo-1765046255479-669cf07a0230?auto=format&fit=crop&w=1200&q=85",
    alt: "Artificial intelligence data visualization",
    tags: ["Python", "BERT", "spaCy", "Hugging Face", "PyTorch", "NLP"],
    period: "2025",
    icon: BrainCircuit
  },
  {
    title: "Causal Inference: Antidepressants & COVID-19",
    subtitle: "Observational data and treatment-effect estimation",
    description: "Applied backdoor adjustment and propensity score matching to estimate average treatment effects using observational health data. Generated Word2Vec embeddings for SNOMED condition codes and conducted sensitivity analysis to validate the robustness of causal estimates.",
    image: "https://images.unsplash.com/photo-1717501219263-9aa2d6a768d0?auto=format&fit=crop&w=1200&q=85",
    alt: "Machine learning neural network visualization",
    tags: ["Python", "Word2Vec", "Propensity Score Matching", "Scikit-learn", "Statistics"],
    period: "2024",
    icon: BrainCircuit
  },
  {
    title: "Scene Understanding Using IoT",
    subtitle: "Published computer-vision and hardware project",
    description: "Built a computer-vision pipeline using CNN models and PyTorch to classify environmental conditions from video. Connected model predictions to Arduino hardware through pyFirmata to trigger physical responses. Published in the International Journal of Innovative Research in Computer and Communication Engineering.",
    image: "https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&w=1200&q=85",
    alt: "Connected electronics and technology components",
    tags: ["PyTorch", "CNN", "Arduino", "pyFirmata", "Computer Vision", "IoT"],
    period: "2022",
    recognition: "Published · IJIRCCE",
    icon: Camera
  }
];

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const Icon = project.icon;
  return (
    <motion.article
      className={`portfolio-project-card ${project.featured ? "is-featured" : ""}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
    >
      <div className="portfolio-project-image">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <span className="portfolio-project-period">{project.period}</span>
        <span className="portfolio-project-icon"><Icon size={19} /></span>
      </div>
      <div className="portfolio-project-body">
        <div className="portfolio-project-kicker">{project.featured ? "FEATURED PROJECT" : "RESEARCH & ENGINEERING"}</div>
        <h2>{project.title}</h2>
        <h3>{project.subtitle}</h3>
        <p>{project.description}</p>
        {project.recognition && <div className="portfolio-project-recognition"><Award size={15} />{project.recognition}</div>}
        <div className="portfolio-project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="portfolio-project-link" href={project.repo ?? "https://github.com/karandevang"} target="_blank" rel="noreferrer">
          <Github size={16} /> {project.repo ? "View the code on GitHub" : "Explore GitHub profile"} <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <main className="portfolio-projects-page">
      <section className="portfolio-projects-hero">
        <div className="container">
          <div className="section-label"><span /> SELECTED WORK & RESEARCH</div>
          <h1>Ideas made <em>tangible.</em></h1>
          <p>Projects across distributed computing, full-stack product engineering, machine learning, and connected devices. Each one is an opportunity to learn by building.</p>
          <div className="portfolio-projects-stats">
            <span><b>05</b> PROJECTS</span><span><b>04</b> DOMAINS</span><span><b>01</b> PUBLICATION</span>
          </div>
        </div>
      </section>
      <section className="container portfolio-projects-grid" aria-label="Project portfolio">
        {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
      </section>
      <section className="container portfolio-projects-cta">
        <div><div className="section-label"><span /> LET’S BUILD SOMETHING</div><h2>Have a good problem<br /><em>to solve?</em></h2><p>I’m always interested in thoughtful engineering, collaboration, and new ideas.</p></div>
        <a className="button button-primary" href="mailto:karanhbkeerthi@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
      </section>
    </main>
  );
}
