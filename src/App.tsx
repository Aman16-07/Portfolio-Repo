import { ArrowDown, ArrowUpRight, AtSign, BriefcaseBusiness, Check, Code2, Github, Linkedin, MapPin, Menu, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const projects = [
  {
    number: '01',
    name: 'ZTA-AI',
    type: 'Enterprise AI · Aexiz Solutions',
    description: 'A policy-driven way for teams to ask questions of company data in natural language. The language model is sandboxed and never touches the underlying data directly.',
    details: ['Claim-based data modeling', 'RBAC & ABAC access controls', 'Validated, trustworthy outputs'],
    color: 'project-sage',
    icon: '◉',
  },
  {
    number: '02',
    name: '24LLM',
    type: 'Workflow automation · Pre-launch',
    description: 'Turns a plain-language description into an editable workflow graph, with connected tools, model choice at each step, and human approval where it matters.',
    details: ['Prompt-to-workflow generation', 'Per-node model selection', 'Human approval steps'],
    color: 'project-lavender',
    icon: '✳',
  },
  {
    number: '03',
    name: 'Marathon ticketing',
    type: 'Full-stack product · Indian Army',
    description: 'A ticketing platform built for a live public event, with secure payment integration and the tools organizers needed to run the day smoothly.',
    details: ['Secure payment flow', 'Automatic ticket generation', 'Operations dashboard'],
    color: 'project-peach',
    icon: '↗',
  },
  {
    number: '04',
    name: 'Aletheia',
    type: 'AI fact-checking · Independent project',
    description: 'An AI-powered fact-checking system designed to evaluate claims and make verification results easier to review.',
    details: ['AI-assisted claim review', 'Claim verification', 'Fact-checking workflow'],
    color: 'project-blue',
    icon: '◎',
  },
]

const skillGroups = [
  { label: 'Languages', skills: ['Python', 'Java', 'TypeScript', 'JavaScript', 'Go', 'SQL'] },
  { label: 'Backend & APIs', skills: ['FastAPI', 'Fastify', 'Node.js', 'REST', 'WebSockets', 'LangGraph'] },
  { label: 'Data', skills: ['PostgreSQL', 'Redis', 'SQLAlchemy', 'Prisma', 'MongoDB', 'Supabase'] },
  { label: 'Cloud & delivery', skills: ['AWS', 'GCP', 'Azure', 'Docker', 'GitHub Actions', 'CI/CD', 'Cloudflare'] },
  { label: 'AI systems', skills: ['LLM orchestration', 'RAG', 'Vector embeddings', 'Multi-agent systems'] },
  { label: 'Creative tools', skills: ['Figma', 'Premiere Pro', 'Filmora'] },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-canvas text-ink">
      <header className="site-header">
        <div className="container flex h-[76px] items-center justify-between">
          <a className="brand" href="#home" aria-label="Aman Kumar home" onClick={closeMenu}>
            <span className="brand-mark">A</span>
            <span>Aman Kumar<span className="brand-period">.</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            <a href="#work" className="nav-link">Work</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
          <Button className="md:hidden" variant="outline" size="icon" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </Button>
        </div>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
          {['Work', 'About', 'Skills', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}<ArrowUpRight size={15} /></a>)}
        </nav>}
      </header>

      <main>
        <section id="home" className="container hero-section">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> SOFTWARE ENGINEER <span className="availability-divider">/</span> BANGALORE, INDIA</div>
            <h1>I build software<br />that makes <span className="highlight">complex</span><br />feel simple<span className="hero-period">.</span></h1>
            <p className="hero-description">Backend-focused software engineer building thoughtful AI systems and reliable products for real-world teams.</p>
            <div className="hero-actions">
              <a href="#work"><Button>Explore my work <ArrowDown size={16} /></Button></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/Aman16-07" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <span className="social-separator">·</span>
              <a href="https://www.linkedin.com/in/amankumar1607/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <span className="social-separator">·</span>
              <a href="mailto:amansharma1219p@gmail.com"><AtSign size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-art-wrap" aria-label="A glimpse into my engineering approach">
            <div className="hero-art-grid" />
            <div className="hero-art-orbit orbit-one" />
            <div className="hero-art-orbit orbit-two" />
            <div className="hero-art-center"><Code2 size={43} strokeWidth={1.35} /><span>MAKE IT<br />THOUGHTFUL</span></div>
            <div className="floating-note note-top"><span className="note-icon"><Sparkles size={16} /></span><span><b>AI, thoughtfully</b><small>Useful by design</small></span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-icon-dark"><Check size={16} /></span><span><b>Built with care</b><small>From idea to delivery</small></span></div>
            <span className="art-caption">A LITTLE ABOUT HOW I WORK <span>↗</span></span>
          </div>
          <a className="scroll-cue" href="#work"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        </section>

        <section id="work" className="section section-work">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow">SELECTED WORK <span>01 — 04</span></div><h2>Products with a purpose<span className="hero-period">.</span></h2></div>
              <p>A mix of applied AI, dependable backend systems, and software made for the people who use it.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => <Card className="project-card" key={project.number}>
                <div className={`project-visual ${project.color}`}>
                  <span className="project-count">{project.number} / 04</span>
                  <div className="project-graphic"><span>{project.icon}</span><i /><i /><i /></div>
                  <span className="project-arrow"><ArrowUpRight size={18} /></span>
                </div>
                <CardHeader className="project-header">
                  <div className="project-type">{project.type}</div>
                  <CardTitle>{project.name}</CardTitle>
                </CardHeader>
                <CardContent className="project-content">
                  <CardDescription>{project.description}</CardDescription>
                  <div className="project-details">{project.details.map((detail) => <Badge variant="outline" key={detail}>{detail}</Badge>)}</div>
                </CardContent>
              </Card>)}
            </div>
          </div>
        </section>

        <section id="about" className="section section-about">
          <div className="container about-layout">
            <div className="about-intro">
              <div className="eyebrow">A LITTLE ABOUT ME <span>BASED IN BANGALORE</span></div>
              <h2>Good engineering<br />starts with <span className="highlight">good questions.</span></h2>
              <p>I&apos;m Aman, a software engineer and Artificial Intelligence student graduating in 2027. I enjoy working across the stack, getting close to the problem, and building systems that are secure, useful, and easy to reason about.</p>
              <p>My experience spans early-stage teams, client-facing AI products, retail automation, and a high-stakes event platform. Outside of engineering, I&apos;ve also worked as a freelance video editor.</p>
              <div className="about-location"><MapPin size={16} /> Bangalore, Karnataka, India</div>
            </div>
            <div className="experience-column">
              <div className="eyebrow">WHERE I&apos;VE BEEN <span>EXPERIENCE</span></div>
              <div className="experience-list">
                <article className="experience-item">
                  <span className="experience-pin"><BriefcaseBusiness size={16} /></span>
                  <div className="experience-meta"><h3>Aexiz Solutions</h3><span>JUL 2025 — PRESENT</span></div>
                  <div className="experience-role">Software Development Engineer <Badge variant="accent">Applied AI</Badge></div>
                  <p>Contribute to the engineering and delivery of client-facing AI products, including a secure enterprise data assistant and a natural-language workflow builder.</p>
                </article>
                <article className="experience-item">
                  <span className="experience-pin"><BriefcaseBusiness size={16} /></span>
                  <div className="experience-meta"><h3>Shriem Labs</h3><span>APR 2025 — PRESENT</span></div>
                  <div className="experience-role">Backend Engineer <Badge variant="secondary">Retail AI</Badge></div>
                  <p>Build backend systems for Planogram Software, a multi-tenant planogram automation platform for apparel retail, using FastAPI, PostgreSQL, SQLAlchemy, and Alembic.</p>
                </article>
                <article className="experience-item experience-item-last">
                  <span className="experience-pin"><Sparkles size={16} /></span>
                  <div className="experience-meta"><h3>Independent</h3><span>FREELANCE</span></div>
                  <div className="experience-role">Video Editor <Badge variant="secondary">Creative</Badge></div>
                  <p>Delivered client video projects end-to-end, from scoping and edits to revisions, using Premiere Pro and Filmora.</p>
                </article>
              </div>
              <div className="education-note"><span className="education-icon">✳</span><span><b>VijayBhoomi University</b><small>B.Tech, Artificial Intelligence · Through 2027</small></span><span className="education-divider" /><span><b>Army Public School</b><small>Sagar, Madhya Pradesh</small></span></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-skills">
          <div className="container">
            <div className="section-heading skills-heading">
              <div><div className="eyebrow">TOOLS OF THE TRADE <span>TECH STACK</span></div><h2>Curious by nature.<br />Practical by choice<span className="hero-period">.</span></h2></div>
              <p>The tools are only part of the work. I care just as much about the system around them: clear interfaces, good defaults, and thoughtful delivery.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => <div className="skill-group" key={group.label}>
                <div className="skill-group-number">0{index + 1}</div><h3>{group.label}</h3>
                <div className="skill-tags">{group.skills.map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}</div>
              </div>)}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-inner">
            <div className="eyebrow contact-eyebrow">HAVE SOMETHING IN MIND? <span>LET&apos;S MAKE IT REAL</span></div>
            <h2>Good work begins<br />with a conversation<span>.</span></h2>
            <p>Have a product idea, an interesting problem, or an opportunity to work together? I&apos;d love to hear about it.</p>
            <div className="contact-links" aria-label="Contact and social links">
              <a href="mailto:amansharma1219p@gmail.com"><AtSign size={16} /> Email</a>
              <a href="https://github.com/Aman16-07" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href="https://www.linkedin.com/in/amankumar1607/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
            </div>
            <div className="contact-meta"><a href="mailto:amansharma1219p@gmail.com">amansharma1219p@gmail.com</a><span>BANGALORE, INDIA · IST</span></div>
            <div className="contact-sparkle">✳</div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">A</span><span>Aman Kumar<span className="brand-period">.</span></span></a>
        <span>© {new Date().getFullYear()} Aman Kumar. Made with intention.</span>
        <div className="footer-links"><a href="https://github.com/Aman16-07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://www.linkedin.com/in/amankumar1607/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="mailto:amansharma1219p@gmail.com" aria-label="Email"><AtSign size={17} /></a></div>
      </footer>
    </div>
  )
}

export default App
