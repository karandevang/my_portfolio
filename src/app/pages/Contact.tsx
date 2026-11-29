import { motion } from "motion/react";
import { useState } from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Send, ArrowUpRight } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    window.location.href = `mailto:karanhbkeerthi@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  const contacts = [
    { icon: Mail, label: "EMAIL", value: "karanhbkeerthi@gmail.com", href: "mailto:karanhbkeerthi@gmail.com" },
    { icon: Phone, label: "PHONE", value: "+1 (978) 421-4920", href: "tel:+19784214920" },
    { icon: MapPin, label: "LOCATION", value: "Lowell, Massachusetts, USA" }
  ];

  return (
    <main className="portfolio-contact-page">
      <section className="portfolio-contact-hero">
        <div className="container">
          <div className="section-label"><span /> CONTACT</div>
          <h1>Let’s start a<br /><em>conversation.</em></h1>
          <p>Have a thoughtful engineering challenge, a project idea, or an opportunity to collaborate? I’d be glad to hear from you.</p>
        </div>
      </section>
      <section className="container portfolio-contact-layout">
        <motion.div className="portfolio-contact-form-wrap" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="section-label"><span /> SEND A MESSAGE</div>
          <h2>Tell me what you’re working on.</h2>
          <form onSubmit={handleSubmit} className="portfolio-contact-form">
            <label>Your name<input name="name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" required /></label>
            <label>Email address<input name="email" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="you@example.com" required /></label>
            <label>Subject<input name="subject" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} placeholder="What would you like to discuss?" required /></label>
            <label>Message<textarea name="message" rows={6} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} placeholder="A little context helps me give you a useful reply..." required /></label>
            <button type="submit"><Send size={16} /> Open email draft <ArrowUpRight size={16} /></button>
          </form>
          <p className="portfolio-contact-note">This opens your default email app with the message details filled in. Nothing is submitted to a server.</p>
        </motion.div>
        <aside className="portfolio-contact-aside">
          <div className="section-label"><span /> GET IN TOUCH</div>
          <h2>Good conversations<br /><em>lead to good work.</em></h2>
          <div className="portfolio-contact-methods">
            {contacts.map(item => <div className="portfolio-contact-method" key={item.label}><item.icon size={18}/><div><span>{item.label}</span>{item.href ? <a href={item.href}>{item.value}</a> : <p>{item.value}</p>}</div></div>)}
          </div>
          <div className="portfolio-contact-social"><a href="https://github.com/karandevang" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/karanhb/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div>
          <div className="portfolio-contact-availability"><span className="live-dot"/> OPEN TO FULL-TIME SOFTWARE ENGINEERING ROLES & COLLABORATIONS</div>
        </aside>
      </section>
    </main>
  );
}
