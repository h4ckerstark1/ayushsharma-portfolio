import profileImage from "./assets/profile.png";
import { ArrowUpRight, Github, Linkedin, Instagram, Mail, ExternalLink, ShieldCheck, Code2, Rocket, Award, BookOpen, Globe, Menu, X, FileBadge } from "lucide-react";
import { useState } from "react";

const socials = [
  { label: "GitHub", href: "https://github.com/h4ckerstark1", Icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/ayush-sharma-hackerstark1-5b4216360", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/hackerstark1/", Icon: Instagram },
  { label: "X", href: "https://x.com/h4ckerstark1", Icon: ExternalLink },
  { label: "Medium", href: "https://medium.com/@h4ckerstark1", Icon: BookOpen },
];

const products = [
  { name: "Sukku", type: "Cybersecurity • Open Source", desc: "A reconnaissance framework built in Go to support security research and authorized information gathering.", href: "https://github.com/h4ckerstark1/Sukku", tag: "Security Research" },
  { name: "Mera Basera", type: "Startup • Housing", desc: "A student-focused room and PG discovery platform designed to make finding accommodation easier.", href: "https://mera-basera.netlify.app/", tag: "Startup" },
  { name: "AlertTree", type: "AI • Monitoring", desc: "An AI-assisted alert discovery and monitoring concept for keeping track of useful updates and workflows.", href: "https://github.com/h4ckerstark1/AlertTree", tag: "AI Product" },
  { name: "Syntex", type: "AI • Workforce", desc: "An AI workforce platform concept for coordinating roles, agents and team workflows.", href: "https://github.com/h4ckerstark1", tag: "AI Product" },
];

const clients = [
  { name: "Chinese Junction", type: "Restaurant Website", location: "Kasia, Kushinagar, Uttar Pradesh", desc: "A website project created for a local restaurant, presenting its information and online presence.", href: "http://6b20d2a1947df.site123.me" },
];

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
function ProjectCard({ item, number }) {
  return <article className="project-card"><div className="card-top"><span className="tag">{item.tag || item.type}</span><span className="number">{number}</span></div><h3>{item.name}<ArrowUpRight size={20}/></h3><p>{item.desc}</p><div className="card-bottom"><span>{item.type}</span><a href={item.href} target="_blank" rel="noreferrer">Explore <ArrowUpRight size={15}/></a></div></article>;
}
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["About","#about"],["Products","#products"],["Client Projects","#clients"],["Certificates","#certificates"],["Writing","#writing"],["Contact","#contact"]];
  return <div className="site-shell">
    <header className="navbar"><a className="brand" href="#home">H4CKER<span>STARK1</span><b>.</b></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?"nav-links open":"nav-links"}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="mailto:hackerteam376@gmail.com">Let's Connect <ArrowUpRight size={15}/></a>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy"><div className="status"><span/> OPEN TO LEARNING & COLLABORATION</div>
          <p className="eyebrow">SECURITY RESEARCHER · BUILDER · WRITER</p>
          <h1>Building ideas.<br/><span>Exploring security.</span></h1>
          <p className="hero-text">I'm Ayush Sharma — a security researcher, bug hunter, entrepreneur and writer interested in building useful products and learning through hands-on work.</p>
          <div className="hero-actions"><a className="button primary" href="#products">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="#contact">Get in touch</a></div>
          <div className="social-row">{socials.map(({label,href,Icon})=><a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon size={18}/></a>)}</div>
        </div>
        <div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="profile-frame"><img src={profileImage} alt="Ayush Sharma portrait" onError={e=>{e.currentTarget.style.display="none"}}/><div className="profile-fallback"><ShieldCheck size={64}/><span>H4CKERSTARK1</span></div></div><div className="floating-chip chip-top"><Code2 size={16}/> Security Research</div><div className="floating-chip chip-bottom"><Rocket size={16}/> Building products</div></div>
      </section>
      <section className="section-wrap section-block" id="about"><SectionTitle eyebrow="01 / ABOUT" title="Curiosity drives everything." text="I enjoy exploring technology, learning how systems work, researching security and turning ideas into practical projects."/><div className="about-grid"><div className="about-panel"><h3>About me</h3><p>My interests span cybersecurity, software projects, entrepreneurship and writing. I share my work publicly and keep learning by building, testing and documenting.</p><p>My focus is on responsible security research and creating useful digital products.</p></div><div className="focus-list"><div><ShieldCheck/><span><b>Security Research</b><small>Web security and authorized bug hunting</small></span></div><div><Code2/><span><b>Product Building</b><small>Turning ideas into working projects</small></span></div><div><BookOpen/><span><b>Writing</b><small>Sharing research notes and technical learnings</small></span></div></div></div></section>
      <section className="section-wrap section-block" id="skills"><SectionTitle eyebrow="02 / SKILLS & TECHNOLOGIES" title="Tools I work with." text="A selection of technologies and areas connected to my projects and learning."/><div className="skill-grid">{["Web Security","Bug Hunting","Vulnerability Assessment","Go","Python","React","JavaScript","Vite"].map(s=><span key={s}>{s}</span>)}</div></section>
      <section className="section-wrap section-block" id="products"><SectionTitle eyebrow="03 / PERSONAL PRODUCTS" title="Things I'm building." text="Independent products and experiments."/><div className="project-grid">{products.map((p,i)=><ProjectCard key={p.name} item={p} number={`0${i+1}`}/>)}</div></section>
      <section className="section-wrap section-block" id="clients"><SectionTitle eyebrow="04 / CLIENT PROJECTS" title="Work created for clients." text="Selected website work and client-facing projects."/><div className="project-grid">{clients.map((p,i)=><ProjectCard key={p.name} item={{...p,tag:"Client Project"}} number={`0${i+1}`}/>)}</div></section>
      <section className="section-wrap section-block" id="achievements"><SectionTitle eyebrow="05 / ACHIEVEMENTS" title="Milestones along the way."/><article className="achievement-card"><div className="achievement-icon"><Award size={28}/></div><div><span className="tag">Recognition · 2026</span><h3>INSPIRE MANAK NLEPC 2026</h3><p>District-level 2nd position for a software innovation.</p></div></article></section>
      <section className="section-wrap section-block" id="certificates"><SectionTitle eyebrow="06 / CERTIFICATES" title="Certificates & learning." text="A place to showcase certificates from courses, webinars, workshops and training."/><div className="empty-certificate"><FileBadge size={30}/><h3>Certificates will be added here</h3><p>Certificate images or PDFs can be added when available. No sample or unverified certificates are displayed.</p></div></section>
      <section className="section-wrap section-block" id="writing"><SectionTitle eyebrow="07 / RESEARCH & WRITING" title="Cybersecurity notes and write-ups." text="Sharing knowledge, technical insights, cybersecurity research and bug-hunting write-ups."/><a className="writing-card" href="https://medium.com/@h4ckerstark1" target="_blank" rel="noreferrer"><div className="writing-icon"><BookOpen size={27}/></div><div><span className="tag">MEDIUM PUBLICATION</span><h3>Read my articles</h3><p>Explore my cybersecurity and bug-hunting related writing on Medium.</p></div><ArrowUpRight className="writing-arrow"/></a></section>
      <section className="section-wrap section-block" id="contact"><SectionTitle eyebrow="08 / CONTACT" title="Let's connect." text="For discussions, collaborations or project enquiries, reach out by email or through my social profiles."/><div className="contact-panel"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h3>Let's make something useful.</h3><a className="email-link" href="mailto:hackerteam376@gmail.com"><Mail size={18}/> hackerteam376@gmail.com</a></div><a className="button primary" href="mailto:hackerteam376@gmail.com">Email me <ArrowUpRight size={17}/></a></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home">H4CKER<span>STARK1</span><b>.</b></a><p>© {new Date().getFullYear()} Ayush Sharma. Built with curiosity.</p><div>{socials.map(({label,href,Icon})=><a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17}/></a>)}</div></footer>
  </div>;
}
