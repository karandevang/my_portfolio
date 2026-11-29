import { motion } from "motion/react";
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Award, BookOpen, Code2, MapPin } from "lucide-react";

const experience = [
  { period: "SEP 2026 TO PRESENT", role: "Associate Systems Analyst", company: "UMass Lowell", location: "Lowell, MA", detail: "Building and connecting enterprise workflows across .NET, DocuSign, Softdocs, and Salesforce." },
  { period: "OCT 2025 TO MAY 2026", role: "Enterprise Applications Intern", company: "UMass Lowell", location: "Lowell, MA", detail: "Integrated DocuSign e-signature workflows into C#/.NET backend systems, reducing manual document turnaround across 3+ administrative departments. Used Salesforce SOQL and Developer Console to create custom reports and metadata-driven dashboards." },
  { period: "JUN TO AUG 2025", role: "Full-Stack Developer", company: "Zero to 1", location: "Remote", detail: "Delivered Spring Boot, Angular, and PostgreSQL features with metadata-driven configuration. Built asynchronous GCP Pub/Sub processing and automated transactional email workflows with SendGrid." },
  { period: "JAN TO MAY 2025", role: "Graduate Teaching Assistant, Operating Systems", company: "UMass Lowell", location: "Lowell, MA", detail: "Supported 60+ students in labs and office hours covering process scheduling, memory management, synchronization, and concurrency in C, Go, and Linux." },
  { period: "AUG 2022 TO JUL 2024", role: "Software Engineer, promoted to Line Manager", company: "SpurTree Technologies Ltd", location: "Bangalore, India", detail: "Built C#/.NET MVC applications and REST APIs. Architected an Azure Service Bus microservice notification platform serving 500K+ users with a 99.9% uptime SLA; cut database query latency by 20% and led a team of four developers." },
  { period: "MAR TO JUN 2022", role: "MERN Stack Developer Intern", company: "Mindtree (L&T)", location: "Bangalore, India", detail: "Developed web applications with MongoDB, Express, React, and Node.js, focusing on query optimization, indexing, and front-end state management." }
];

const skills = [
  { title: "Languages", items: "Java · Python · C# · JavaScript · TypeScript · SQL · C++ · Go · HTML/CSS" },
  { title: "Frameworks & platforms", items: "React · Angular · .NET Core · FastAPI · Spring Boot · Node.js · Express.js" },
  { title: "Data, cloud & tooling", items: "PostgreSQL · MySQL · MongoDB · AWS RDS/S3 · Azure · GCP Pub/Sub · Oracle DB · Git · Docker · Azure DevOps" },
  { title: "AI & developer tools", items: "TensorFlow · GitHub Copilot · Claude Code · Cursor · Agile/Scrum" }
];

const education = [
  { degree: "M.S. Computer Science", school: "University of Massachusetts Lowell", place: "Lowell, MA", period: "May 2026", detail: "Coursework: Algorithms, Operating Systems, AI, NLP, Optimization, Social Computing, and UI/UX." },
  { degree: "B.E. Computer Science", school: "Malnad College of Engineering", place: "Hassan, India", period: "Aug 2022", detail: "Coursework: Object-Oriented Programming, AI, Machine Learning, and Relational Databases." }
];

const certifications = [
  { name: "Salesforce Certified Agentforce Specialist", issuer: "Salesforce", period: "2025" },
  { name: "5-Day AI Agents Intensive", issuer: "Google · Kaggle", period: "" },
  { name: "Cloud Computing", issuer: "NPTEL", period: "APR 2021" },
  { name: "Programming in C", issuer: "NPTEL", period: "OCT 2020" }
];

export function About() {
  return (
    <main className="portfolio-about-page">
      <section className="portfolio-about-hero">
        <div className="container">
          <div className="section-label"><span /> ABOUT & EXPERIENCE</div>
          <h1>Curious by nature.<br /><em>Engineer by craft.</em></h1>
          <p>I’m Karan Hassan Balarama, a software engineer drawn to backend architecture, distributed systems, and products that make complex work simpler. I enjoy moving between the details of implementation and the bigger picture of how systems behave in the real world.</p>
          <div className="portfolio-about-location"><MapPin size={15} /> Lowell, Massachusetts, USA</div>
        </div>
      </section>

      <section className="container portfolio-about-section">
        <div className="portfolio-about-heading"><div className="section-label"><span /> THE JOURNEY</div><h2>Experience that <em>scales.</em></h2></div>
        <div className="portfolio-experience-list">
          {experience.map((item, index) => (
            <motion.article key={item.company + item.period} className="portfolio-experience-item" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
              <div className="portfolio-experience-period">{item.period}</div>
              <div className="portfolio-experience-marker"><BriefcaseBusiness size={16} /></div>
              <div className="portfolio-experience-copy"><h3>{item.role}</h3><div className="portfolio-experience-company">{item.company} <span>·</span> {item.location}</div><p>{item.detail}</p></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="portfolio-about-skills">
        <div className="container">
          <div className="portfolio-about-heading"><div className="section-label"><span /> TOOLKIT</div><h2>Tools for the <em>work.</em></h2><p>Technologies I’ve used across production systems, product development, cloud integrations, and applied AI.</p></div>
          <div className="portfolio-skills-grid">
            {skills.map((skill, index) => <article key={skill.title}><span>0{index + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p></article>)}
          </div>
        </div>
      </section>

      <section className="container portfolio-about-section portfolio-about-lower">
        <div className="portfolio-about-column">
          <div className="portfolio-about-heading"><div className="section-label"><span /> EDUCATION</div><h2>Learning is <em>continuous.</em></h2></div>
          {education.map(item => <article className="portfolio-credential" key={item.degree}><GraduationCap size={19}/><div><h3>{item.degree}</h3><b>{item.school}</b><span>{item.place} · {item.period}</span><p>{item.detail}</p></div></article>)}
        </div>
        <div className="portfolio-about-column">
          <div className="portfolio-about-heading"><div className="section-label"><span /> CERTIFICATIONS</div><h2>Knowledge <em>in practice.</em></h2></div>
          {certifications.map(item => <article className="portfolio-certification" key={item.name}><Award size={17}/><div><h3>{item.name}</h3><p>{[item.issuer, item.period].filter(Boolean).join(" · ")}</p></div></article>)}
          <div className="portfolio-publication"><BookOpen size={18}/><div><span>PUBLICATION</span><h3>Scene Understanding Using IoT</h3><p>International Journal of Innovative Research in Computer and Communication Engineering. Computer vision and CNN-based weather-scene understanding connected to Arduino hardware.</p><a href="https://lnkd.in/g6YJTBJv" target="_blank" rel="noreferrer">View publication <ArrowUpRight size={14}/></a></div></div>
        </div>
      </section>
      <section className="container portfolio-about-cta"><Code2 size={23}/><div><h2>Let’s make useful things.</h2><p>Interested in backend engineering, distributed systems, or building products with real-world impact?</p></div><a href="mailto:karanhbkeerthi@gmail.com">Get in touch <ArrowUpRight size={16}/></a></section>
    </main>
  );
}
