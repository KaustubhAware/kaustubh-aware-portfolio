import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Menu,
  MoveUpRight,
  X,
} from 'lucide-react'
import PortraitDissolve from './components/PortraitDissolve.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'

const portfolioYear = new Date().getFullYear()
const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const projectImageSrcSet = (folder) => [360, 640, 960, 1440]
  .map((width) => `${publicAsset(`images/projects/${folder}/cover-${width}.webp`)} ${width}w`)
  .join(', ')
const projectImageSizes = (index) => {
  const fullWidthOnMobile = index === 0 || index === 3
  const smallMobile = fullWidthOnMobile ? 'calc(100vw - 38px)' : 'calc(50vw - 25px)'
  const mobile = fullWidthOnMobile ? 'calc(100vw - 48px)' : 'calc(50vw - 33px)'
  const desktop = index === 0 ? '58vw' : index === 1 ? '34vw' : '42vw'
  return `(max-width: 420px) ${smallMobile}, (max-width: 760px) ${mobile}, ${desktop}`
}
const resumeUrl = publicAsset('documents/resume.pdf')
const gmailComposeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=kaustubhaware9%40gmail.com'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const configuredContactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || ''
const contactEmail = configuredContactEmail
const hasContactEmail = emailPattern.test(contactEmail)

const nav = [
  ['Home', 'home'],
  ['Work', 'work'],
  ['About', 'about'],
  ['Journey', 'journey'],
  ['Toolkit', 'toolkit'],
  ['Resume', 'resume'],
  ['Contact', 'contact'],
]

const scrollSpySections = ['home', 'work', 'about', 'journey', 'recognition', 'toolkit', 'resume', 'contact']
const scrollSpyLink = { recognition: 'journey' }

function GithubMark(props) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
}

const projects = [
  {
    name: 'TravelGenie',
    type: 'AI TRAVEL PLANNING / FULL STACK',
    subtitle: 'Personalized trips and vendor workflows',
    desc: 'Plans personalized trips and supports booking and vendor workflows across a travel platform.',
    stack: ['Python', 'Flask', 'React.js', 'PostgreSQL', 'REST APIs', 'Gemini AI', 'JWT Auth', 'Git'],
    note: 'Plan a trip around what matters to you.',
    image: publicAsset('images/projects/travelgenie/cover.png'),
    imageSrcSet: projectImageSrcSet('travelgenie'),
    imageWidth: 1881,
    imageHeight: 888,
    imageAlt: 'TravelGenie project cover',
    features: ['Gemini AI personalized itinerary generation', 'Secure JWT authentication', 'Vendor management and booking workflows', 'Trip customization', 'Responsive customer and vendor dashboards', 'Package reviews and analytics'],
    github: 'https://github.com/KaustubhAware/TravelGenie', live: '', documentation: '',
  },
  {
    name: 'HealthFreak',
    type: 'AI HEALTH / VOICE ASSISTANCE',
    subtitle: 'Voice assistance and health tracking',
    desc: 'Combines AI voice conversations, symptom tracking, emergency alerts, and nearby care search.',
    stack: ['Next.js', 'Node.js', 'Gemini AI', 'AssemblyAI', 'Google Fit API', 'VAPI', 'NeonDB'],
    note: 'AI medical voice agent and health tracking.',
    image: publicAsset('images/projects/healthfreak/cover.png'),
    imageSrcSet: projectImageSrcSet('healthfreak'),
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt: 'HealthFreak project cover',
    features: ['AI medical voice assistant using AssemblyAI and Gemini', 'Symptom conversations and health tracking', 'SOS alerts with live GPS location sharing', 'AI symptom checker', 'Nearby hospital finder using Google Maps API'],
    github: 'https://github.com/KaustubhAware/healthfreak-website', live: '', documentation: '',
  },
  {
    name: 'Mockex',
    type: 'AI / INTERVIEW PREPARATION',
    subtitle: 'AI interview practice workspace',
    desc: 'Practice with Gemini-generated questions, Web Speech answers, webcam face detection, and AI feedback.',
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL', 'Gemini API', 'Web Speech API'],
    note: 'Practice for your next interview.',
    image: publicAsset('images/projects/mockerx/cover.png'),
    imageSrcSet: projectImageSrcSet('mockerx'),
    imageWidth: 1880,
    imageHeight: 863,
    imageAlt: 'Mockex interview preparation project cover',
    features: ['Gemini-generated job-specific questions', 'Web Speech API answer recording', 'Webcam-based face detection', 'AI-driven feedback', 'Secure sessions and structured question navigation'],
    github: 'https://github.com/KaustubhAware/Ai-Powered-Mock-Interview', live: '', documentation: '',
  },
  {
    id: 'doodlemath',
    name: 'DoodleMath',
    subtitle: 'AI-Powered Visual Math & Drawing Workspace',
    type: 'AI / FULL-STACK DEVELOPMENT',
    desc: 'Draw equations, diagrams, and sketches for Gemini interpretation and structured results.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'Google Gemini API'],
    note: 'Draw, submit, and explore structured results.',
    image: publicAsset('images/projects/doodlemath/cover.png'),
    imageSrcSet: projectImageSrcSet('doodlemath'),
    imageWidth: 1692,
    imageHeight: 836,
    imageAlt: 'DoodleMath landing page with a drawing workspace preview and sample analysis results',
    features: [
      'Draw with mouse, touch, or stylus on an interactive canvas',
      'Choose pen color and size, use the eraser, and clear the canvas with its results and saved variables',
      'Submit canvas images to a FastAPI backend for Gemini interpretation',
      'Receive structured math, assignment, visual description, and diagram results',
      'Render math with MathJax and move result cards around the workspace',
      'Reuse assigned variables in a subsequent drawing analysis',
    ],
    github: 'https://github.com/KaustubhAware/DoodleMath', live: '', documentation: '',
  },
]

const recognitions = [
  {
    title: 'Google Student Ambassador Program',
    description: 'Selected for the program.',
  },
  {
    title: 'Research Publication',
    description: 'HealthFreak – AI Medical Voice Agent, IRJIET, November 2025.',
  },
  {
    title: 'Copyright Registration',
    description: 'Copyright registered for the AI-Powered Mock Interview System.',
  },
]

const skills = [
  { title: 'Programming Languages', items: ['Python', 'JavaScript', 'PHP', 'SQL'] },
  { title: 'Backend Engineering', items: ['Flask', 'FastAPI', 'REST APIs', 'JWT Authentication'] },
  { title: 'Frontend Development', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'NeonDB'] },
  { title: 'AI & Cloud', items: ['Gemini API', 'Firebase', 'Cloud Computing Fundamentals'] },
  { title: 'Computer Science', items: ['Object-Oriented Programming', 'DBMS', 'Data Structures & Algorithms', 'Operating Systems', 'Computer Networks'] },
  { title: 'Developer Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <m.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}

function Heading({ eyebrow, children, side }) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{children}</h2>
      </div>
      {side && <p>{side}</p>}
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const navRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        navRef.current?.querySelector('.menu-toggle')?.focus()
      }
    }
    function closeOnOutsidePointer(event) {
      if (!navRef.current?.contains(event.target)) setOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
    }
  }, [open])

  useEffect(() => {
    let frame = 0
    const update = () => {
      const offset = (document.querySelector('.nav-wrap')?.getBoundingClientRect().bottom ?? 70) + 24
      const sections = scrollSpySections.map((id) => document.getElementById(id)).filter(Boolean)
      let current = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) current = scrollSpyLink[section.id] ?? section.id
        else break
      }
      setActive((previous) => previous === current ? previous : current)
      frame = 0
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  return (
    <header className="nav-wrap" ref={navRef}>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="primary-navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([label, id]) => (
          <a key={id} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  const [portrait, setPortrait] = useState(true)
  const [portraitAspect, setPortraitAspect] = useState('756 / 1110')
  const sectionRef = useRef(null)
  const portraitRef = useRef(null)
  const nameRef = useRef(null)
  const contextRef = useRef(null)
  const progressRef = useRef(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const state = { progress: 0 }
    const renderProgress = () => {
      const progress = state.progress
      progressRef.current = progress
      progressRef.onProgress?.()
      if (portraitRef.current) {
        portraitRef.current.style.transform = reduceMotion
          ? 'translate3d(0, 0, 0)'
          : `translate3d(0, ${progress * -1.5}vh, 0) scale(${1 + progress * .025})`
      }
      if (nameRef.current) {
        const riseProgress = Math.max(0, Math.min(1, (progress - .04) / .66))
        const fadeProgress = Math.max(0, Math.min(1, (progress - .72) / .26))
        const fade = fadeProgress * fadeProgress * (3 - 2 * fadeProgress)
        nameRef.current.style.opacity = reduceMotion ? '1' : String(1 - fade)
        nameRef.current.style.transform = reduceMotion
          ? 'none'
          : `translate3d(0, ${-22 * riseProgress}vh, 0) scale(${1 + riseProgress * .025})`
      }
      if (contextRef.current) {
        const fadeProgress = Math.max(0, Math.min(1, progress / .34))
        const fade = fadeProgress * fadeProgress * (3 - 2 * fadeProgress)
        contextRef.current.style.opacity = reduceMotion ? '1' : String(1 - fade)
        contextRef.current.style.transform = reduceMotion ? 'none' : `translate3d(0, ${progress * 12}px, 0)`
        contextRef.current.inert = !reduceMotion && progress > .34
      }
    }
    if (reduceMotion) {
      renderProgress()
      return undefined
    }
    let cancelled = false
    let context
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, scrollTriggerModule]) => {
      if (cancelled) return
      const gsap = gsapModule.default
      gsap.registerPlugin(scrollTriggerModule.ScrollTrigger)
      context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
            invalidateOnRefresh: true,
          },
        })
        timeline.to(state, { progress: 1, duration: 1, ease: 'none', onUpdate: renderProgress })
        renderProgress()
      }, section)
    })
    return () => { cancelled = true; context?.revert() }
  }, [reduceMotion])

  return (
    <section id="home" className="hero-scroll" ref={sectionRef}>
      <div className="hero">
        <aside className="hero-editorial hero-editorial-left" aria-hidden="true">
          <span className="editorial-vertical">KAUSTUBH AWARE / DEVELOPER</span>
          <span className="editorial-index">01 — 06<br />PORTFOLIO / 2026</span>
          <span className="editorial-rule" />
        </aside>
        <aside className="hero-editorial hero-editorial-right" aria-hidden="true">
          <span className="editorial-index">INDEPENDENT<br />DIGITAL PRACTICE</span>
          <span className="editorial-rule" />
          <span className="editorial-vertical">AI · PYTHON · FULL STACK</span>
        </aside>
        <div className="hero-center">
          <div className="hero-copy">
            <span className="eyebrow">PYTHON BACKEND / FULL-STACK DEVELOPER</span>
            <div className="portrait-column">
              <div className="portrait-glow" aria-hidden="true" />
              <div className="portrait-frame" ref={portraitRef} style={{ aspectRatio: portraitAspect }}>
                {portrait ? (
                  <picture className="portrait-picture">
                    <source type="image/webp" srcSet={publicAsset('images/portrait.webp')} />
                    <img
                      src={publicAsset('images/portrait.png')}
                      alt="Portrait of Kaustubh Aware"
                      width="457"
                      height="445"
                      fetchPriority="high"
                      decoding="async"
                      onLoad={(event) => {
                        const { naturalWidth, naturalHeight } = event.currentTarget
                        if (naturalWidth && naturalHeight) setPortraitAspect(`${naturalWidth} / ${naturalHeight}`)
                      }}
                      onError={() => setPortrait(false)}
                    />
                  </picture>
                ) : (
                  <div className="portrait-placeholder"><strong>Portrait unavailable</strong></div>
                )}
                {portrait && <PortraitDissolve progressRef={progressRef} disabled={reduceMotion} />}
              </div>
            </div>
            <h1 className="hero-name" ref={nameRef}><span>Kaustubh</span><em>Aware</em></h1>
            <div className="hero-context" ref={contextRef}>
              <p className="hero-tagline">Building AI-enabled software with a practical engineering mindset.</p>
              <p className="hero-description">I work across Python backend systems, REST APIs, and full-stack applications.</p>
              <svg className="hero-sparkle" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.7 9.3 22.5 12l-7.8 2.7L12 22.5l-2.7-7.8L1.5 12l7.8-2.7L12 1.5Z" /></svg>
              <div className="hero-actions">
                <a className="button button-light" href="#work">Explore my work <ArrowDown size={15} /></a>
                <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bottom"><span>BASED IN INDIA</span><span>SCROLL TO EXPLORE</span></div>
      </div>
    </section>
  )
}

function ProjectModal({ project, onClose }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!project) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const modal = document.querySelector('.case-modal')
        const focusable = [...(modal?.querySelectorAll('button, a[href]') ?? [])]
        if (!focusable.length) return
        if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1).focus() }
        else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus() }
      }
    }

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    requestAnimationFrame(() => document.querySelector('.case-modal .modal-close')?.focus())

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      previousFocus?.focus?.()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <m.div
          className="modal-backdrop"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onClick={onClose}
        >
          <m.div
            className="case-modal"
            data-lenis-prevent
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close details">
              <X aria-hidden="true" />
            </button>
            <span className="eyebrow">CASE STUDY / {project.type}</span>
            <h2 id="project-modal-title">{project.name}</h2>
            {project.subtitle && <p className="modal-project-title">{project.subtitle}</p>}
            <p>{project.desc}</p>
            <div className="modal-project-image">{project.image ? <><picture className="modal-project-picture">{project.imageSrcSet && <source type="image/webp" srcSet={project.imageSrcSet} sizes="(max-width: 724px) calc(100vw - 96px), 584px" />}<img src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} loading="lazy" decoding="async" onError={(event) => { event.currentTarget.parentElement.hidden = true; event.currentTarget.parentElement.nextElementSibling.hidden = false }} /></picture><span className="project-modal-mark" aria-hidden="true" hidden>{project.name}</span></> : <span className="project-modal-mark" aria-hidden="true">{project.name}</span>}</div>
            <dl><dt>Category</dt><dd>{project.type}</dd><dt>Overview</dt><dd>{project.desc}</dd><dt>Technology</dt><dd>{project.stack.join(' / ')}</dd>{project.problem && <><dt>Problem</dt><dd>{project.problem}</dd></>}{project.solution && <><dt>Approach</dt><dd>{project.solution}</dd></>}{project.features?.length > 0 && <><dt>Key features</dt><dd>{project.features.join(' · ')}</dd></>}{project.learning && <><dt>Learning</dt><dd>{project.learning}</dd></>}</dl>
            <div className="modal-links">{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()}><GithubMark /> View on GitHub <ArrowUpRight aria-hidden="true" /></a>}{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={14} /></a>}{project.documentation && <a href={project.documentation} target="_blank" rel="noopener noreferrer">Documentation <ArrowUpRight size={14} /></a>}</div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

function ProjectCard({ project, index, onViewDetails }) {
  return (
    <Reveal className="project-card" delay={index * 0.07}>
      <div className="project-art">
        <span className="project-index">0{index + 1} / 04</span>
        {project.image ? <><picture className="project-picture">{project.imageSrcSet && <source type="image/webp" srcSet={project.imageSrcSet} sizes={projectImageSizes(index)} />}<img className="project-image" src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} loading="lazy" decoding="async" onError={(event) => { event.currentTarget.parentElement.hidden = true; event.currentTarget.parentElement.nextElementSibling.hidden = false }} /></picture><div className="art-mark" aria-hidden="true" hidden>{project.name.slice(0, 1)}<i>{project.name.slice(1, 2)}</i></div></> : <div className="art-mark" aria-hidden="true">{project.name.slice(0, 1)}<i>{project.name.slice(1, 2)}</i></div>}
        <span className="art-caption">{project.note}</span>
        <button className="detail-button" type="button" onClick={() => onViewDetails(project)} aria-label={`View details for ${project.name}`}>
          <MoveUpRight aria-hidden="true" />
        </button>
      </div>
      <div className="project-info">
        <div className="project-info-heading">
          <span className="eyebrow">{project.type}</span>
          <h3>{project.name}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <p className="project-description">{project.desc}</p>
        <div className="project-info-footer">
          <ul className="project-tech-tags" aria-label="Technology stack">
            {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="project-links">
            <a href={project.github} target="_blank" rel="noopener noreferrer"><GithubMark /> View on GitHub <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function Work() {
  const [active, setActive] = useState(null)

  return (
    <section id="work" className="section work-section">
      <Heading eyebrow="01 / SELECTED WORK" side="A collection of projects, experiments and ideas brought to life.">
        Ideas are a beginning.<br /><em>Building is the journey.</em>
      </Heading>
      <div className="project-grid">
        {projects.map((project, index) => <ProjectCard key={project.id ?? project.name} project={project} index={index} onViewDetails={setActive} />)}
      </div>
      <p className="work-note">Selected explorations · More details available on request</p>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about-section">
      <Heading eyebrow="02 / ABOUT">A thoughtful<br /><em>way to build.</em></Heading>
      <div className="about-grid">
        <div className="about-mark" aria-hidden="true">K<span>.</span>A</div>
        <div className="about-copy">
          <p className="large-copy">I focus first on the problem a product needs to solve, then break the work into clear, dependable parts.</p>
          <p>My approach starts with reliable backend foundations and straightforward APIs, bringing AI into a product when it helps make the experience more useful.</p>
        </div>
      </div>
    </section>
  )
}

function Journey() {
  const reduceMotion = useReducedMotion()
  const entries = [
    {
      period: '2024' + String.fromCharCode(8211) + '2026',
      title: 'Master of Computer Applications',
      description: 'Completed my MCA at MET Bhujbal Knowledge City Institute of Engineering, Adgaon, Nashik, with a CGPA of 7.80. Built a foundation in backend development, databases, and full-stack application development.',
    },
    {
      period: 'FEB 2025',
      title: 'Python Programming and AI & ML',
      description: 'Completed Python Programming and AI & ML certification, strengthening programming fundamentals, applied problem-solving, and understanding of intelligent systems.',
    },
    {
      period: 'OCT' + String.fromCharCode(8211) + 'NOV 2025',
      title: 'Research Publication & Project Development',
      description: 'Published research on HealthFreak ' + String.fromCharCode(8211) + ' AI Medical Voice Agent in IRJIET (November 2025). Developed projects including TravelGenie and Mockex, alongside completing Full Stack Development certification in October 2025.',
    },
    {
      period: 'NEXT',
      title: 'Building Scalable Backend & AI Products',
      description: 'Focused on developing reliable backend applications, REST APIs, and AI-powered products using Python, Flask/FastAPI, PostgreSQL, and modern frontend technologies.',
      future: true,
    },
  ]

  return (
    <section id="journey" className="section journey-section">
      <div className="journey-kicker"><span aria-hidden="true" /> <span>03 / THE JOURNEY</span></div>
      <div className="journey-layout">
        <m.div className="journey-statement" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.2, 0.7, 0.2, 1] }}>
          <h2>Started with code.<br /><em>Kept asking why.</em></h2>
          <p>My work brings together backend development, full-stack applications, and practical AI integrations.</p>
        </m.div>
        <div className="journey-timeline">
          <span className="journey-track" aria-hidden="true" />
          {entries.map((milestone, index) => (
            <m.article className={`journey-milestone${milestone.future ? ' is-future' : ''}`} key={milestone.title} initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.09 }}>
              <span className="journey-node" aria-hidden="true" />
              <span className="journey-period">{milestone.period}</span><h3>{milestone.title}</h3><p>{milestone.description}</p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section id="recognition" className="section recognition">
      <div className="recognition-layout">
        <div className="recognition-content">
          <span className="eyebrow">RECOGNITION</span>
          <h2>Recognition &amp; Achievements</h2>
          <p className="recognition-intro">A few meaningful milestones across research, community, and creative work.</p>
          <div className="recognition-list">
            {recognitions.map((recognition, index) => (
              <article className="recognition-entry" key={recognition.title}>
                <span className="recognition-index">0{index + 1}</span>
                <div className="recognition-copy">
                  <h3>{recognition.title}</h3>
                  <p>{recognition.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="recognition-illustration">
          <img className="recognition-art object-contain" src={publicAsset('images/recognition/recognition.svg')} alt="Professional reviewing milestone charts at a desk" />
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="toolkit" className="section skills-section">
      <Heading eyebrow="05 / THE TOOLKIT" side="A collection of technologies and engineering fundamentals I use across backend development, frontend experiences, databases, and AI-powered applications.">
        Tools I use to turn ideas<br /><em>into working software.</em>
      </Heading>
      <div className="skills-grid">
        {skills.map(({ title, items }, index) => (
          <Reveal className={'skill-group skill-group-' + (index + 1)} key={title} tabIndex={0}>
            <span className="skill-index">0{index + 1} / 07</span>
            <h3>{title}</h3>
            <ul className="skill-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Resume() {
  return (
    <section id="resume" className="section resume-section">
      <Heading eyebrow="06 / RESUME" side="A concise overview of my background, education, and work.">
        The details<br /><em>behind the work.</em>
      </Heading>
      <div className="resume-panel">
        <p>View or download my resume as a PDF.</p>
        <div className="resume-actions">
          <a className="button button-light" href={resumeUrl} target="_blank" rel="noopener noreferrer">View Resume <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a className="button button-outline" href={resumeUrl} download="Kaustubh-Aware-Resume.pdf">Download Resume <Download size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy email')
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyLabel('Copied')
      setCopyStatus('Email address copied to clipboard.')
    } catch {
      setCopyLabel('Select email to copy')
      setCopyStatus('Clipboard access is unavailable. Select the email address to copy it.')
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <span className="eyebrow">GET IN TOUCH</span>
      <div className="contact-layout">
        <div className="contact-copy">
          <h2>Have a project<br /><em>in mind?</em></h2>
          <p className="contact-intro">I'm always open to meaningful conversations, collaboration, and interesting opportunities.</p>
        </div>
        <div className="contact-details">
          <div className="contact-email-row">
            {hasContactEmail
              ? <a className="contact-email" href={'mailto:' + contactEmail}>{contactEmail}</a>
              : <p className="contact-email">Email address unavailable</p>}
            <button className="contact-copy" type="button" onClick={copyEmail} disabled={!hasContactEmail}>{copyLabel}</button>
          </div>
          <span className="contact-copy-status" role="status" aria-live="polite">{copyStatus}</span>
          <a className="button button-light contact-gmail" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">Email Me <ArrowUpRight size={15} aria-hidden="true" /></a>
          <div className="contact-socials" aria-label="Other ways to connect">
            <a href="https://github.com/KaustubhAware" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href="https://linkedin.com/in/kaustubhaware" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-message">
            <h2>Let's build something meaningful.</h2>
            <p>Python Backend <span aria-hidden="true">&middot;</span> Full-Stack Development <span aria-hidden="true">&middot;</span> AI Applications</p>
          </div>
          <nav className="footer-links" aria-label="Contact and social links">
            <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">Email Me <span aria-hidden="true">&middot;</span> kaustubhaware9@gmail.com</a>
            <a href="https://github.com/KaustubhAware" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/kaustubhaware" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>&copy; {portfolioYear} Kaustubh Aware</span>
          <span>Built with care.</span>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <div className="ticker"><span>IDEAS INTO REALITY</span><i>✳</i><span>BUILD WITH INTENTION</span><i>✳</i><span>ALWAYS IN PROGRESS</span></div>
        <Work />
        <About />
        <Journey />
        <Achievements />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
    </LazyMotion>
  )
}
