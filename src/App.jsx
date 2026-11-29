import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, Award, BrainCircuit, BriefcaseBusiness, Cloud, Code2, Database,
  ExternalLink, Globe2, Mail, MapPin, Menu, Moon, Mountain,
  CloudRain, Sun, Volume2, VolumeX, X, ChartNoAxesColumnIncreasing,
  Download, GraduationCap, CalendarDays,
} from 'lucide-react'
import { projects } from './data/projects'
import { skillGroups } from './data/skills'
import './App.css'

const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Beyond', 'Contact']

const iconMap = {
  code: Code2,
  globe: Globe2,
  database: Database,
  brain: BrainCircuit,
  chart: ChartNoAxesColumnIncreasing,
  cloud: Cloud,
}

const gallery = [
  { src: '/gallery/ridge.jpeg', alt: 'Ayush at a mountain ridge with a sweeping valley view' },
  { src: '/gallery/camp.jpeg', alt: 'Ayush resting beside camp tents in the mountain mist' },
  { src: '/gallery/waterfall.jpeg', alt: 'Ayush standing by a misty green waterfall landscape' },
  { src: '/gallery/stream.jpeg', alt: 'Ayush standing on a rocky stream at a mountain waterfall' },
  { src: '/gallery/portrait.jpeg', alt: 'Ayush smiling beside a mountain road' },
]

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [rainy, setRainy] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [lightbox, setLightbox] = useState(null)
  const [rainOn, setRainOn] = useState(false)
  const [audioBlocked, setAudioBlocked] = useState(false)
  const [volume, setVolume] = useState(0.08)
  const rainRef = useRef(null)
  const heroRef = useRef(null)
  const beyondRef = useRef(null)
  const phrases = ['Web Developer', 'Data & ML Learner', 'Trekker']

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    let phraseIndex = 0
    let charIndex = 0
    let deleting = false
    let timer
    const type = () => {
      const phrase = phrases[phraseIndex]
      if (!deleting) {
        charIndex++
        setTyped(phrase.slice(0, charIndex))
        if (charIndex === phrase.length) {
          deleting = true
          timer = setTimeout(type, 1300)
          return
        }
      } else {
        charIndex--
        setTyped(phrase.slice(0, charIndex))
        if (charIndex === 0) {
          deleting = false
          phraseIndex = (phraseIndex + 1) % phrases.length
        }
      }
      timer = setTimeout(type, deleting ? 38 : 72)
    }
    timer = setTimeout(type, 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) heroRef.current.style.setProperty('--parallax', `${window.scrollY * 0.18}px`)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const section = beyondRef.current
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => {
      setRainOn(entry.intersectionRatio >= 0.2)
    }, { threshold: 0.2 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!rainOn) {
      rainRef.current?.pause()
      rainRef.current = null
      return
    }
    const audio = new Audio('/audio/calming-rain.mp3')
    audio.loop = true
    audio.volume = volume
    audio.play()
      .then(() => setAudioBlocked(false))
      .catch(() => {
        setRainOn(false)
        setAudioBlocked(true)
      })
    rainRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
      if (rainRef.current === audio) rainRef.current = null
    }
  }, [rainOn])

  useEffect(() => {
    if (rainRef.current instanceof HTMLAudioElement) rainRef.current.volume = volume
  }, [volume])

  const hour = new Date().getHours()
  const sky = hour >= 5 && hour < 8 ? 'sunrise' : hour >= 8 && hour < 17 ? 'day' : hour >= 17 && hour < 20 ? 'sunset' : 'night'

  const scrollTo = (label) => {
    document.getElementById(label.toLowerCase().replace('education', 'education'))?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const reveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55 },
  }

  return (
    <div className={`site ${rainy ? 'rainy' : ''}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <a className="brand" href="#hero" aria-label="Back to top">AT<span>.</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map((link) => (
            <button key={link} onClick={() => scrollTo(link)}>{link === 'Education' ? 'Education' : link}</button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setRainy(!rainy)} aria-label="Toggle rainy-night mode" title="Rainy-night mode">
            <CloudRain size={18} />
          </button>
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle light and dark mode">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>

      <header id="hero" ref={heroRef} className={`hero sky-${sky}`}>
        {sky === 'night' && <div className="stars" aria-hidden="true" />}
        {rainy && <div className="rain" aria-hidden="true">{Array.from({ length: 32 }).map((_, i) => <i key={i} />)}</div>}
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="availability"><span /> Open to Work</div>
            <h1>Ayush <span>Tripathi</span></h1>
            <div className="typing"><span>{typed}</span><b aria-hidden="true">|</b></div>
            <p className="hero-summary">MCA (AI & ML) student building web apps and exploring machine learning.</p>
            <div className="hero-buttons">
              <button className="button primary" onClick={() => scrollTo('Projects')}>View My Work <ArrowRight size={17} /></button>
              <a className="button secondary" href="/Ayush-Tripathi-Resume.pdf" download><Download size={17} /> Download Resume</a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> Kanpur, Uttar Pradesh</span>
              <a href="mailto:ayushtripathi432@gmail.com"><Mail size={15} /> ayushtripathi432@gmail.com</a>
            </div>
          </motion.div>
          <motion.div className="hero-orb" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="portrait"><img src="/gallery/portrait.jpeg" alt="Ayush Tripathi smiling outdoors" /></div>
            <div className="orbit orbit-one"><Code2 size={19} /></div>
            <div className="orbit orbit-two"><BrainCircuit size={19} /></div>
            <div className="orbit orbit-three"><Mountain size={19} /></div>
          </motion.div>
        </div>
        <div className="role-strip" role="region" aria-label="Roles Ayush is looking for" tabIndex="0">
          <strong>Roles I'm Looking For</strong>
          {['Web Developer', 'Software Developer', 'Systems Analyst', 'Data Analyst', 'Junior ML Engineer'].map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
        <div className="mountains" aria-hidden="true"><div className="mountain far" /><div className="mountain near" /></div>
      </header>

      <main>
        <section id="about" className="section">
          <motion.div className="section-heading" {...reveal}>
            <span>01 / About</span>
            <h2>From data science <em>to web development.</em></h2>
          </motion.div>
          <motion.div className="about-grid" {...reveal}>
            <div className="about-card">
              <p>I’m an <strong>MCA (AI & ML)</strong> student with a PG Diploma in Data Science and Machine Learning. I build web applications with React.js, Node.js, Express.js and MongoDB, and I’m skilled in Java, Python, SQL and JavaScript.</p>
              <a className="text-link" href="mailto:ayushtripathi432@gmail.com">Let’s work together <ArrowRight size={16} /></a>
            </div>
            <div className="about-stats">
              <div><strong>3</strong><span>Featured projects</span></div>
              <div><strong>92%</strong><span>CNN test accuracy</span></div>
              <div><strong>2027</strong><span>MCA target</span></div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="section alt">
          <motion.div className="section-heading" {...reveal}>
            <span>02 / Skills</span>
            <h2>Tools I work <em>with</em></h2>
          </motion.div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = iconMap[group.icon]
              return (
                <motion.article className="skill-card" key={group.title} {...reveal} transition={{ duration: 0.45, delay: index * 0.04 }}>
                  <div className="skill-icon"><Icon /></div>
                  <h3>{group.title}</h3>
                  <div className="chips">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </motion.article>
              )
            })}
          </div>
        </section>

        <section id="projects" className="section">
          <motion.div className="section-heading" {...reveal}>
            <span>03 / Projects</span>
            <h2>Selected <em>work</em></h2>
          </motion.div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article className="project-card" key={project.title} {...reveal}>
                <div className={`project-visual visual-${index + 1}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {project.metric && <div className="metric">{project.metric}</div>}
                </div>
                <div className="project-content">
                  <p className="project-date"><CalendarDays size={14} /> {project.date}</p>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p>{project.description}</p>
                  <div className="chips">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer"><Globe2 size={16} /> GitHub</a>
                    {project.live ? <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live Demo</a> : <span className="muted-action">Live demo soon</span>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section alt">
          <motion.div className="section-heading" {...reveal}>
            <span>04 / Experience</span>
            <h2>Learning by <em>doing</em></h2>
          </motion.div>
          <motion.article className="experience-card" {...reveal}>
            <div className="experience-icon"><BriefcaseBusiness /></div>
            <div>
              <p className="project-date">May - Jun 2022 · 6 weeks</p>
              <h3>Data Science Intern</h3>
              <p>Built practical foundations across Python, statistics, predictive modeling, machine learning fundamentals, data preprocessing and analysis.</p>
            </div>
          </motion.article>
        </section>

        <section id="education" className="section">
          <motion.div className="section-heading" {...reveal}>
            <span>05 / Education & Certifications</span>
            <h2>Education & <em>credentials</em></h2>
          </motion.div>
          <div className="education-grid">
            <motion.div className="timeline" {...reveal}>
              {[
                ['MCA, AI & ML', 'Chandigarh University', '2025 - 2027 · Pursuing', 'CGPA 6.85'],
                ['PG Diploma, Data Science & ML', 'CSJM University, Kanpur', '2021 - 2022', 'CGPA 6.8'],
                ['B.Ed.', 'DBRAU Agra', '2021 - 2023', ''],
                ['B.Sc. (Zoology, Botany, Chemistry)', 'Subharti University', '2015 - 2019', '70%'],
              ].map((item) => (
                <article key={item[0]}><div className="timeline-dot"><GraduationCap size={16} /></div><div><p>{item[2]}</p><h3>{item[0]}</h3><span>{item[1]} {item[3] && `· ${item[3]}`}</span></div></article>
              ))}
            </motion.div>
            <motion.div className="cert-list" {...reveal}>
              {[
                'SAS Certified Specialist: Forecasting and Optimization Using SAS Viya',
                'Applications of Machine Learning Using SAS Viya',
                'National Workshop on Data Science and ML',
                'IIT Kanpur: Data Science for Engineers, Data Mining, R Programming, Azure Data Lake',
                'Accenture Data Analytics Job Simulation',
              ].map((cert, index) => (
                <article key={cert}><div><Award size={19} /></div><p>{cert}</p>{index < 3 && <span>{index === 0 ? 'Sep 2026' : index === 1 ? 'Aug 2026' : 'Jul 2022'}</span>}</article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="beyond" ref={beyondRef} className="section beyond">
          <motion.div className="section-heading" {...reveal}>
            <span>06 / Beyond the Code</span>
            <h2>Life beyond <em>the screen</em></h2>
          </motion.div>
          <motion.p className="beyond-intro" {...reveal}>Mountain trekking, camping, golden sunrises and sunsets, and the quiet rhythm of rain at night keep me grounded.</motion.p>
          <div className="beyond-grid">
            <motion.div className="gallery" {...reveal}>
              {gallery.map((image, index) => (
                <button key={image.src} onClick={() => setLightbox(index)} aria-label={`Open photo: ${image.alt}`}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </button>
              ))}
            </motion.div>
            <motion.div className="trail-log" {...reveal}>
              <h3><Mountain size={18} /> My Trail Log</h3>
              <video className="trail-video" src="/gallery/trail.mp4" poster="/gallery/ridge.jpeg" muted loop playsInline controls preload="metadata" />
              {[
                ['Upcoming', 'Next mountain trail', 'Place placeholder'],
                ['Past trek', 'A weekend above the clouds', 'Place placeholder'],
                ['Camping', 'Rainfall beneath the trees', 'Place placeholder'],
              ].map((entry, index) => (
                <article key={entry[1]}><span>{String(index + 1).padStart(2, '0')}</span><div><p>{entry[0]}</p><h4>{entry[1]}</h4><small>{entry[2]}</small></div></article>
              ))}
            </motion.div>
          </div>
          <div className="rain-player">
            <button className="icon-button" onClick={() => { setAudioBlocked(false); setRainOn(!rainOn) }} aria-label={rainOn ? 'Turn ambient rain off' : 'Turn ambient rain on'}>
              {rainOn ? <Volume2 /> : <VolumeX />}
            </button>
            <div><strong>Ambient rain</strong><span>{audioBlocked ? 'Tap to start audio' : rainOn ? 'Playing softly' : 'Off'}</span></div>
            <input aria-label="Ambient rain volume" type="range" min="0" max="0.25" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <motion.div className="contact-wrap" {...reveal}>
            <div>
              <span className="contact-kicker">07 / Contact</span>
              <h2>Get in <em>touch.</em></h2>
              <div className="social-links">
                <a href="https://github.com/AT0518" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
                <a href="https://linkedin.com/in/ayush-tripathi-502567107" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
                <a href="mailto:ayushtripathi432@gmail.com" aria-label="Email"><Mail /></a>
              </div>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); alert('Thanks! Connect this form to EmailJS or Formspree before publishing.') }}>
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label>Message<textarea name="message" required rows="5" placeholder="Tell me about the opportunity..." /></label>
              <button className="button primary" type="submit">Send Message <ArrowRight size={17} /></button>
            </form>
          </motion.div>
        </section>
      </main>

      <footer><a className="brand" href="#hero">AT<span>.</span></a><p>© {new Date().getFullYear()} Ayush Tripathi</p></footer>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button className="lightbox-close" aria-label="Close photo preview" onClick={() => setLightbox(null)}><X /></button>
            <motion.img src={gallery[lightbox].src} alt={gallery[lightbox].alt} initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={(event) => event.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
