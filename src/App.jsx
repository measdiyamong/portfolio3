import { useLayoutEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Asterisk, Instagram, Github, Menu, X } from 'lucide-react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { education, experience, profile, projects, skills } from './data/portfolio'
import ProjectDetail from './ProjectDetail'
import ProjectPreview from './ProjectPreview'

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Work', '#work'], ['About', '#about'], ['Approach', '#approach'], ['Contact', '#contact']]

  return <header className="header wrap">
    <a className="brand" href="#top" aria-label="Meas Diyamong, home">MD<span>.</span></a>
    <nav id="primary-navigation" className={open ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="header-cta" href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation">{open ? <X /> : <Menu />}</button>
  </header>
}

function ProjectCard({ project, index }) {
  return <motion.article className={`ux-project-card ux-project-${project.preview}`} variants={fadeUp}>
    <Link to={`/projects/${project.slug}`} className="ux-preview-link" aria-label={`Explore ${project.title} project details`}>
      <ProjectPreview project={project} mode="cover" />
      <span className="preview-open"><ArrowUpRight size={20} /></span>
    </Link>
    <div className="project-meta"><span>{project.category}</span><span>{project.number} / 03</span></div>
    <div className="ux-project-heading"><h3>{project.title}</h3><span>{project.type}</span></div>
    <p className="project-description">{project.summary}</p>
    <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    <Link className="text-link" to={`/projects/${project.slug}`}>EXPLORE PROJECT <ArrowUpRight size={14} /></Link>
  </motion.article>
}

function Home() {
  return <>
    <div className="topline"><span>WEB DEVELOPER / PROBLEM SOLVER</span><span>PORTFOLIO — 2026</span></div>
    <Header />
    <main id="top">
      <section className="hero wrap">
        <div className="hero-kicker"><span className="status-dot" /> OPEN TO WEB DEVELOPMENT OPPORTUNITIES <span className="kicker-line" /> CAMBODIA</div>
        <motion.div className="hero-heading" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .12 } } }}>
          <motion.h1 variants={fadeUp}>Building for<br /><span className="serif-word">the web</span><br /><span className="outlined-word">with intention.</span></motion.h1>
        </motion.div>
        <div className="hero-bottom">
          <p className="hero-intro">I'm <strong>Meas Diyamong</strong> — a web developer building useful interfaces, reliable APIs, and thoughtful digital experiences.</p>
          <a className="round-link" href="#work" aria-label="Scroll to selected work"><ArrowDown size={21} /></a>
          <div className="hero-side-note">THOUGHTFUL<br />CODE & CRAFT <Asterisk size={17} /></div>
        </div>
        <div className="hero-visual ux-hero-visual">
          <div className="hero-visual-image"><img src="/images/profile1.png" alt="Meas Diyamong portfolio banner with a monochrome portrait and software developer typography" /></div>
        </div>
      </section>

      <section className="intro-strip wrap" id="about">
        <div className="section-label"><span>01 / A LITTLE INTRO</span><span>BUILDING FOR PEOPLE, LEARNING EVERY DAY</span></div>
        <div className="intro-content">
          <h2>Curious by nature.<br /><span>Building with purpose.</span></h2>
          <div className="intro-copy">
            <p>I'm an Information Technology student at SETEC Institute focusing on web development and building practical digital experiences.</p>
            <p>I enjoy working across the stack—from responsive frontends to backend APIs and databases. My projects use technologies such as React, Node.js, C#, and ASP.NET Core, and I'm currently learning MySQL and Oracle Database.</p>
            <Link className="text-link" to="/about">A LITTLE MORE ABOUT ME <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="work-section wrap ux-work-section" id="work">
        <div className="section-label"><span>02 / SELECTED WORK</span><span>WEB APPLICATIONS & APIS</span></div>
        <div className="work-heading"><h2>Building useful<br /><span>things for web.</span></h2><p>A selection of backend and full-stack projects, with the technologies and architecture behind each.</p></div>
        <motion.div className="ux-project-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .08 }} variants={{ visible: { transition: { staggerChildren: .12 } } }}>
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </motion.div>
        <div className="work-footnote"><span>PROJECT DETAILS & SOURCE REPOSITORIES</span><a href={profile.github} target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={13} /></a></div>
      </section>

      <section className="manifesto ux-manifesto">
        <div className="wrap manifesto-inner"><span className="manifesto-index">A NOTE TO SELF — 001</span><p>Good software isn't just what it does.<br /><em>It's how thoughtfully it works for people.</em></p><Asterisk className="manifesto-star" size={34} /></div>
      </section>

      <section className="skills-section wrap" id="skills">
        <div className="section-label"><span>03 / WHAT I BRING</span><span>WEB, BACKEND & DATABASES</span></div>
        <div className="skills-layout"><h2>A growing<br /><span>toolkit.</span></h2><div className="skills-columns">{skills.map((group, i) => <div className="skill-group" key={group.title}><span className="skill-number">0{i + 1}</span><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div></div>
      </section>

      <section className="experience-section wrap ux-journey" id="approach">
        <div className="section-label"><span>04 / HOW I APPROACH DEVELOPMENT</span><span>UNDERSTAND, BUILD, IMPROVE</span></div>
        <div className="approach-grid">
          <h2>Think it through.<br /><span>Build it well.</span></h2>
          <div className="approach-steps">
            <article><span>01</span><div><h3>Understand</h3><p>Clarify the goal, the users, and the requirements before choosing an approach.</p></div></article>
            <article><span>02</span><div><h3>Structure</h3><p>Break the work into clear components, data models, and API responsibilities.</p></div></article>
            <article><span>03</span><div><h3>Build</h3><p>Develop the interface and backend in focused steps, keeping code readable and maintainable.</p></div></article>
            <article><span>04</span><div><h3>Verify</h3><p>Test the main flows, handle edge cases, and improve the result from what I learn.</p></div></article>
          </div>
        </div>
      </section>

      <section className="experience-section wrap ux-experience" id="experience">
        <div className="section-label"><span>05 / THE JOURNEY</span><span>EXPERIENCE & EDUCATION</span></div>
        <div className="experience-layout">
          <h2>Creative eye.<br /><span>Technical roots.</span></h2>
          <div className="timeline-wrap">
            <h3 className="timeline-heading">EXPERIENCE</h3>
            {experience.map(item => <div className="timeline-item" key={item.company}>
              <span className="timeline-date">{item.date}</span>
              <div><h4>{item.title}</h4><span className="timeline-company">{item.company}</span><p>{item.detail}</p></div>
            </div>)}
            <h3 className="timeline-heading education-heading">EDUCATION</h3>
            {education.map(item => <div className="timeline-item education-item" key={item.place}>
              <span className="timeline-date">{item.date}</span>
              <div><h4>{item.title}</h4><span className="timeline-company">{item.place}</span></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><div className="section-label"><span>06 / GET IN TOUCH</span><span>OPEN TO WEB DEVELOPER ROLES</span></div><p className="contact-overline">WEB DEVELOPER · CAMBODIA</p><h2>Let's build<br /><span>something useful.</span></h2><p className="contact-intro">I'm looking for an opportunity to grow as a web developer, contribute to a thoughtful team, and build useful digital products.</p><a className="contact-button" href={`mailto:${profile.email}`}>SEND ME AN EMAIL <ArrowUpRight size={19} /></a><div className="contact-bottom"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><span>{profile.location.toUpperCase()}</span></div></div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#top">MD<span>.</span></a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><div className="socials"><a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href={profile.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">TT</a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a></div><span>© 2026 MEAS DIYAMONG</span></footer>
  </>
}

function AboutPage() {
  return <main className="about-page">
    <div className="about-topline"><Link to="/" className="brand">MD<span>.</span></Link><Link to="/" className="about-back">← BACK TO PORTFOLIO</Link></div>
    <section className="about-page-hero">
      <div className="about-copy">
        <p className="eyebrow">A LITTLE MORE ABOUT ME</p>
        <h1>Curious by nature.<br /><span>Building for the web.</span></h1>
        <p>I'm Meas Diyamong, an Information Technology student at SETEC Institute with a focus on web development and building practical digital experiences.</p>
        <p>I enjoy bringing together frontend interfaces, backend APIs, and database-driven features. My projects have given me experience with React, Node.js, C#, ASP.NET Core, Entity Framework Core, and PostgreSQL. I'm also learning MySQL and Oracle Database to broaden my web development toolkit.</p>
        <p>My experience as a Content Creator at ZANDO strengthened my creative communication and attention to presentation. I enjoy learning new technologies, solving problems step by step, and turning ideas into working projects.</p>
        <a className="text-link" href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={15} /></a>
      </div>
      <figure className="about-portrait"><img src="/images/MeasDiyamong.JPG" alt="Meas Diyamong" /><figcaption><span>FIG. 02</span><span>MEAS DIYAMONG · CAMBODIA</span></figcaption></figure>
    </section>
    <section className="about-details">
      <div><span className="about-detail-label">BASED IN</span><p>Cambodia</p></div>
      <div><span className="about-detail-label">FOCUS</span><p>Web development · REST APIs · Database-driven applications</p></div>
      <div><span className="about-detail-label">CURRENTLY LEARNING</span><p>MySQL · Oracle Database</p></div>
    </section>
    <footer className="about-footer"><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><Link to="/">BACK TO SELECTED WORK ↗</Link></footer>
  </main>
}

export default function App() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return <Routes>
    <Route path="/about" element={<AboutPage />} />
    <Route path="/projects/:slug" element={<ProjectDetail />} />
    <Route path="*" element={<Home />} />
  </Routes>
}

