import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, FileText, Terminal, Sparkles } from 'lucide-react';

const GitHubIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

import { SITE_CONFIG } from '../site-config.js';
import { PROJECTS, SKILLS } from './data.js';
import WebGLBackground from './components/WebGLBackground.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import MagneticButton from './components/MagneticButton.jsx';
import Preloader from './components/Preloader.jsx';
import ProjectCard3D from './components/ProjectCard3D.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import NeuralLab from './components/NeuralLab.jsx';
import EasterEggTerminal from './components/EasterEggTerminal.jsx';

gsap.registerPlugin(ScrollTrigger);

const LANG_KEY = 'portfolio-lang';

function readInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'de' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState(readInitialLang);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState('all');
  const [auroraMode, setAuroraMode] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [toast, setToast] = useState('');
  const [clock, setClock] = useState('');
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });

  const hSectionRef = useRef(null);
  const hTrackRef = useRef(null);
  const marqueeTopRef = useRef(null);
  const marqueeBotRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) {
      setReducedMotion(mq.matches);
      const onChange = (e) => setReducedMotion(e.matches);
      mq.addEventListener?.('change', onChange);
      return () => mq.removeEventListener?.('change', onChange);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Live Europe/Berlin clock
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setClock(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Hidden Easter Egg triggers: Shift+E toggles Aurora Shader, typing "rohit" opens terminal
  useEffect(() => {
    let buffer = '';
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        setAuroraMode((prev) => {
          const next = !prev;
          setToast(next ? 'AURORA SHADER ACTIVATED' : 'SHADER RESTORED');
          setTimeout(() => setToast(''), 2600);
          return next;
        });
        return;
      }
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-5);
        if (buffer === 'rohit') {
          setTermOpen(true);
          buffer = '';
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lenis smooth scroll + GSAP ScrollTrigger horizontal showcase + velocity marquee
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    let marqPos = 0;
    const raf = (time) => {
      lenis.raf(time);
      const vel = Math.max(-18, Math.min(18, lenis.velocity || 0));
      marqPos = (marqPos + 0.38 + Math.abs(vel) * 0.14) % 50;
      if (marqueeTopRef.current) {
        marqueeTopRef.current.style.transform = `translate3d(-${marqPos}%, 0, 0)`;
      }
      if (marqueeBotRef.current) {
        marqueeBotRef.current.style.transform = `translate3d(-${50 - marqPos}%, 0, 0)`;
      }
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const track = hTrackRef.current;
        const section = hSectionRef.current;
        if (!track || !section) return;
        const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: () => -getScrollDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getScrollDist()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
      });

      gsap.from('.reveal-section-head', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#lab',
          start: 'top 80%',
          once: true,
        },
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, loaded]);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 0.85, offset: -20, force: true });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredSkills = useMemo(() => {
    if (skillFilter === 'all') return SKILLS;
    return SKILLS.filter((s) => s.domain === skillFilter);
  }, [skillFilter]);

  const copyPortfolioUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setToast(window.location.href);
      setTimeout(() => setToast(''), 2500);
    }
  };

  const isDe = lang === 'de';

  return (
    <div className={`app-shell ${auroraMode ? 'is-aurora' : ''}`}>
      <WebGLBackground auroraMode={auroraMode} reducedMotion={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />
      <Preloader reducedMotion={reducedMotion} onDone={() => setLoaded(true)} />

      <a className="skip-link" href="#work">
        {isDe ? 'Zu den Projekten springen' : 'Skip to projects'}
      </a>

      <header className="cine-header">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#top');
          }}
          data-cursor="HOME"
        >
          <span className="brand-dot" aria-hidden="true" />
          <strong>{SITE_CONFIG.brandName}</strong>
        </a>

        <nav className="cine-nav" aria-label={isDe ? 'Hauptnavigation' : 'Primary navigation'}>
          <button type="button" onClick={() => scrollTo('#work')} data-cursor="VIEW">
            {isDe ? 'Projekte' : 'Work'}
          </button>
          <button type="button" onClick={() => scrollTo('#lab')} data-cursor="LAB">
            {isDe ? 'KI & Systeme' : 'AI Lab'}
          </button>
          <button type="button" onClick={() => scrollTo('#skills')} data-cursor="STACK">
            Skills
          </button>
          <button type="button" onClick={() => scrollTo('#contact')} data-cursor="PING">
            {isDe ? 'Kontakt' : 'Contact'}
          </button>
        </nav>

        <div className="header-controls">
          <div className="lang-pill" role="group" aria-label="Language / Sprache">
            <button
              type="button"
              className={isDe ? 'is-active' : ''}
              aria-pressed={isDe}
              onClick={() => setLang('de')}
            >
              DE
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className={!isDe ? 'is-active' : ''}
              aria-pressed={!isDe}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            className="icon-chip"
            onClick={() => setAuroraMode((p) => !p)}
            aria-label={isDe ? 'Aurora-Shader umschalten' : 'Toggle Aurora shader mode'}
            title="Shift+E"
            data-cursor="FX"
          >
            <Sparkles size={14} />
          </button>
        </div>
      </header>

      <main id="top">
        {/* 1. CINEMATIC HERO */}
        <section
          className="hero-stage"
          onPointerMove={(e) => {
            if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
            const x = (e.clientX / window.innerWidth - 0.5) * 28;
            const y = (e.clientY / window.innerHeight - 0.5) * 18;
            setHeroMouse({ x, y });
          }}
        >
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-content">
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 0.9, duration: 0.7 }}
            >
              <span className="pulse-dot" aria-hidden="true" />
              {SITE_CONFIG.role[lang]}
            </motion.p>

            <h1
              className="hero-headline"
              style={
                reducedMotion
                  ? undefined
                  : { transform: `translate3d(${heroMouse.x * 0.4}px, ${heroMouse.y * 0.35}px, 0)` }
              }
            >
              <span className="hl-row">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: reducedMotion ? 0 : 0.95, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  CRAFTING <em>living</em>
                </motion.span>
              </span>
              <span className="hl-row hl-indent">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: reducedMotion ? 0 : 1.07, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  AI &amp; WEB SYSTEMS
                </motion.span>
              </span>
            </h1>

            <motion.div
              className="hero-bottom-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 1.2, duration: 0.75 }}
            >
              <p className="hero-lead">
                {isDe
                  ? 'Interaktive Web-Erlebnisse, praxisnahe KI-Integrationen für FAQs & Workflows sowie WhatsApp-Buchungslösungen — technisch präzise und visuell unverwechselbar.'
                  : 'Cinematic front-end experiences, practical AI workflow & FAQ assistants, and WhatsApp booking systems engineered for real small businesses.'}
              </p>

              <div className="hero-ctas">
                <MagneticButton
                  className="btn-primary-cine"
                  onClick={() => scrollTo('#work')}
                  cursorLabel="EXPLORE"
                >
                  {isDe ? 'Projekte entdecken' : 'Explore Projects'} <ArrowUpRight size={17} />
                </MagneticButton>
                <MagneticButton
                  className="btn-ghost-cine"
                  onClick={() => scrollTo('#contact')}
                  cursorLabel="CONNECT"
                >
                  {isDe ? 'Kontakt' : 'Get in Touch'}
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          <div className="hero-scroll-cue" aria-hidden="true">
            <span>{isDe ? 'SCROLLEN' : 'SCROLL'}</span>
            <div className="scroll-line" />
          </div>
        </section>

        {/* 2. SCROLL-VELOCITY DUAL MARQUEE */}
        <section className="marquee-band" aria-hidden="true">
          <div className="marquee-row" ref={marqueeTopRef}>
            <span>AI AGENTS · WEBGL SHADERS · REACT · THREE.JS · WHATSAPP AUTOMATION · GSAP ·&nbsp;</span>
            <span>AI AGENTS · WEBGL SHADERS · REACT · THREE.JS · WHATSAPP AUTOMATION · GSAP ·&nbsp;</span>
          </div>
          <div className="marquee-row marquee-outline" ref={marqueeBotRef}>
            <span>BESPOKE INTERFACES · LENIS PHYSICS · PYTHON · FULL-STACK ML · INTERACTIVE UI ·&nbsp;</span>
            <span>BESPOKE INTERFACES · LENIS PHYSICS · PYTHON · FULL-STACK ML · INTERACTIVE UI ·&nbsp;</span>
          </div>
        </section>

        {/* 3. HORIZONTAL SCROLLING 3D PROJECT SHOWCASE */}
        <section className="horizontal-section" id="work" ref={hSectionRef}>
          <div className="h-header">
            <div>
              <p className="section-kicker">{isDe ? '01 / AUSGEWÄHLTE KONZEPTE' : '01 / SELECTED WORK'}</p>
              <h2>
                {isDe ? (
                  <>
                    Fünf <em>lebendige</em> Web-Konzepte
                  </>
                ) : (
                  <>
                    Five <em>distinct</em> interactive concepts
                  </>
                )}
              </h2>
            </div>
            <p className="h-sub">
              {isDe
                ? 'Vertikal scrollen, um horizontal durch echte Betriebskonzepte aus Deutschland zu gleiten. Karte anklicken für die Vollbild-Ansicht.'
                : 'Scroll vertically to glide horizontally through five bespoke live demos built for real independent businesses in Germany. Click any card for fullscreen inspection.'}
            </p>
          </div>

          <div className="h-track-viewport">
            <div className="h-track" ref={hTrackRef}>
              {PROJECTS.map((project) => (
                <ProjectCard3D
                  key={project.id}
                  project={project}
                  lang={lang}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE AI/ML & ARCHITECTURE NEURAL LAB */}
        <section className="lab-section" id="lab">
          <div className="section-shell">
            <div className="reveal-section-head section-head-split">
              <div>
                <p className="section-kicker">{isDe ? '02 / FÄHIGKEITEN & ARCHITEKTUR' : '02 / CAPABILITIES & ARCHITECTURE'}</p>
                <h2>
                  {isDe ? (
                    <>
                      Systeme mit <em>Substanz</em>
                    </>
                  ) : (
                    <>
                      Engineering <em>beyond</em> templates
                    </>
                  )}
                </h2>
              </div>
              <p className="section-sub">
                {isDe
                  ? 'Wählen Sie einen Knoten im Diagramm, um Architektur und Nutzen für kleine Unternehmen und digitale Produkte zu erkunden.'
                  : 'Interact with any node in the graph to explore how custom web engineering, AI automation, and WhatsApp flows fit together.'}
              </p>
            </div>

            <NeuralLab lang={lang} />
          </div>
        </section>

        {/* 5. INTERACTIVE SKILLS CONSTELLATION */}
        <section className="skills-section" id="skills">
          <div className="section-shell">
            <div className="section-head-split">
              <div>
                <p className="section-kicker">{isDe ? '03 / TECHNOLOGIEN' : '03 / TECHNICAL STACK'}</p>
                <h2>
                  {isDe ? (
                    <>
                      Werkzeuge im <em>Einsatz</em>
                    </>
                  ) : (
                    <>
                      Stack &amp; <em>craft</em>
                    </>
                  )}
                </h2>
              </div>

              <div className="skill-filters" role="group" aria-label={isDe ? 'Skills filtern' : 'Filter skills'}>
                {[
                  ['all', isDe ? 'Alle' : 'All'],
                  ['ai', 'AI / ML'],
                  ['frontend', 'Frontend'],
                  ['motion', 'WebGL & Motion'],
                  ['backend', 'Backend & APIs'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={skillFilter === key ? 'is-active' : ''}
                    onClick={() => setSkillFilter(key)}
                    aria-pressed={skillFilter === key}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <motion.div className="skills-grid" layout>
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.28 }}
                  className={`skill-chip domain-${skill.domain}`}
                  data-cursor="STACK"
                >
                  <span className="chip-dot" aria-hidden="true" />
                  {skill.name}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6. SPECTACULAR FINAL CONTACT STAGE */}
        <section className="contact-stage" id="contact">
          <div className="section-shell contact-inner">
            <p className="section-kicker">{isDe ? '04 / BEREIT FÜR DAS NÄCHSTE PROJEKT?' : '04 / LET’S BUILD SOMETHING UNFORGETTABLE'}</p>
            <h2 className="contact-mega">
              LET’S <em>build</em><br />
              TOGETHER.
            </h2>

            <div className="contact-btn-row">
              <MagneticButton
                as="a"
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-cine"
                cursorLabel="GITHUB"
              >
                <GitHubIcon /> GitHub (@AhireRohit) <ArrowUpRight size={16} />
              </MagneticButton>

              {SITE_CONFIG.linkedinUrl && (
                <MagneticButton
                  as="a"
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-cine"
                  cursorLabel="LINKEDIN"
                >
                  <LinkedInIcon /> LinkedIn <ArrowUpRight size={16} />
                </MagneticButton>
              )}

              {SITE_CONFIG.contactEmail && (
                <MagneticButton
                  as="a"
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="btn-ghost-cine"
                  cursorLabel="EMAIL"
                >
                  <Mail size={17} /> {SITE_CONFIG.contactEmail}
                </MagneticButton>
              )}

              {SITE_CONFIG.resumeUrl && (
                <MagneticButton
                  as="a"
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-cine"
                  cursorLabel="PDF"
                >
                  <FileText size={17} /> Resume
                </MagneticButton>
              )}

              <MagneticButton
                className="btn-ghost-cine"
                onClick={copyPortfolioUrl}
                cursorLabel="COPY"
              >
                {copiedUrl ? <Check size={16} /> : <Copy size={16} />}
                {copiedUrl ? (isDe ? 'Link kopiert' : 'URL Copied') : isDe ? 'Portfolio-Link kopieren' : 'Copy Portfolio URL'}
              </MagneticButton>
            </div>

            {!SITE_CONFIG.contactEmail && !SITE_CONFIG.linkedinUrl && (
              <p className="config-note">
                {isDe ? (
                  <>
                    Optional: E-Mail, LinkedIn, WhatsApp und Lebenslauf-PDF einfach zentral in <code>src/site-config.js</code> ergänzen.
                  </>
                ) : (
                  <>
                    Add your direct email, LinkedIn URL, WhatsApp number, and resume PDF anytime inside <code>src/site-config.js</code>.
                  </>
                )}
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="cine-footer">
        <div className="footer-left">
          <span>© 2026 {SITE_CONFIG.fullName}</span>
          <span className="footer-sep">·</span>
          <span>{SITE_CONFIG.location}</span>
          {clock && (
            <>
              <span className="footer-sep">·</span>
              <span className="mono">{clock} CET</span>
            </>
          )}
        </div>

        <button
          type="button"
          className="term-trigger"
          onClick={() => setTermOpen(true)}
          data-cursor="CMD"
          title={isDe ? 'Terminal öffnen (oder "rohit" tippen)' : 'Open terminal (or type "rohit")'}
        >
          <Terminal size={13} />
          <span>SYS_CMD</span>
        </button>
      </footer>

      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
      />

      <EasterEggTerminal
        open={termOpen}
        onClose={() => setTermOpen(false)}
        auroraMode={auroraMode}
        onToggleAurora={() => setAuroraMode((p) => !p)}
      />

      {toast && (
        <div className="cine-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
