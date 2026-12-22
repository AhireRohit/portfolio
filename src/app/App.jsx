import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, FileText, Terminal, Sparkles } from 'lucide-react';

import { SITE_CONFIG } from '../site-config.js';
import { PROJECTS, SKILLS } from './data.js';
import WebGLBackground from './components/WebGLBackground.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import MagneticButton from './components/MagneticButton.jsx';
import Preloader from './components/Preloader.jsx';
import ProjectCard3D from './components/ProjectCard3D.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import ServicesShowcase from './components/ServicesShowcase.jsx';
import NeuralLab from './components/NeuralLab.jsx';
import EasterEggTerminal from './components/EasterEggTerminal.jsx';

gsap.registerPlugin(ScrollTrigger);

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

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
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState('all');
  const [auroraMode, setAuroraMode] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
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

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Berlin',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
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
          setToast(next ? 'Aurora shader active' : 'Default shader restored');
          setTimeout(() => setToast(''), 2400);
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

  // FIXED: Lenis smooth scrolling wired cleanly to GSAP ticker (seconds -> milliseconds!)
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    let marqPos = 0;
    const raf = (timeSeconds) => {
      // CRITICAL FIX: GSAP ticker passes time in SECONDS, Lenis expects MILLISECONDS.
      lenis.raf(timeSeconds * 1000);
      const vel = Math.max(-14, Math.min(14, lenis.velocity || 0));
      marqPos = (marqPos + 0.025 + Math.abs(vel) * 0.022) % 50;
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
      mm.add('(min-width: 1025px) and (pointer: fine)', () => {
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
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      gsap.from('.reveal-once', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#services',
          start: 'top 82%',
          once: true,
        },
      });
    });

    const onResizeRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResizeRefresh);

    return () => {
      window.removeEventListener('resize', onResizeRefresh);
      lenis.off('scroll', onLenisScroll);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 0.85, offset: -16, force: true });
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
      setTimeout(() => setToast(''), 2400);
    }
  };

  const copyDemoBrief = async () => {
    const template =
      lang === 'de'
        ? 'Anfrage für eine kostenlose Website-Demo\n- Unternehmen & Branche:\n- Aktuelle Website (falls vorhanden):\n- Gewünschte Funktionen (Website / Shop / Buchung / Dashboard):\n- Wunschtermin:'
        : 'Free website demo request\n- Business name & industry:\n- Current website (if any):\n- Needed features (website / store / booking / dashboard):\n- Preferred timeline:';
    try {
      await navigator.clipboard.writeText(template);
      setCopiedBrief(true);
      setToast(lang === 'de' ? 'Demo-Anfragevorlage kopiert' : 'Demo brief template copied');
      setTimeout(() => {
        setCopiedBrief(false);
        setToast('');
      }, 2400);
    } catch {
      setToast(lang === 'de' ? 'Kopieren nicht verfügbar' : 'Clipboard unavailable');
      setTimeout(() => setToast(''), 2400);
    }
  };

  const isDe = lang === 'de';

  return (
    <div className={`app-shell ${auroraMode ? 'is-aurora' : ''}`}>
      <WebGLBackground auroraMode={auroraMode} reducedMotion={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />
      <Preloader reducedMotion={reducedMotion} />

      <a className="skip-link" href="#work">
        {isDe ? 'Zu den Konzepten springen' : 'Skip to concept work'}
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
          <strong>{SITE_CONFIG.brandName}</strong>
        </a>

        <nav className="cine-nav" aria-label={isDe ? 'Hauptnavigation' : 'Primary navigation'}>
          <button type="button" onClick={() => scrollTo('#work')} data-cursor="VIEW">
            {isDe ? 'Konzepte' : 'Concepts'}
          </button>
          <button type="button" onClick={() => scrollTo('#services')} data-cursor="DEMO">
            {isDe ? 'Leistungen' : 'Services'}
          </button>
          <button type="button" onClick={() => scrollTo('#lab')} data-cursor="LAB">
            {isDe ? 'Systeme' : 'Architecture'}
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
            <Sparkles size={14} strokeWidth={1.7} />
          </button>
        </div>
      </header>

      <main id="top">
        {/* 1. Hero */}
        <section
          className="hero-stage"
          onPointerMove={(e) => {
            if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 14;
            setHeroMouse({ x, y });
          }}
        >
          <div className="hero-content">
            <motion.p
              className="hero-role"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 0.75, duration: 0.55 }}
            >
              {SITE_CONFIG.role[lang]}
            </motion.p>

            <h1
              className="hero-headline"
              style={
                reducedMotion
                  ? undefined
                  : { transform: `translate3d(${heroMouse.x * 0.32}px, ${heroMouse.y * 0.25}px, 0)` }
              }
            >
              <span className="hl-row">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: reducedMotion ? 0 : 0.82, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isDe ? 'Websites, Shops und' : 'Websites, stores and'}
                </motion.span>
              </span>
              <span className="hl-row hl-indent">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: reducedMotion ? 0 : 0.92, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isDe ? 'KI-Systeme für Betriebe' : 'AI systems built to ship'}
                </motion.span>
              </span>
            </h1>

            <motion.div
              className="hero-bottom-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 1.05, duration: 0.6 }}
            >
              <p className="hero-lead">
                {isDe
                  ? 'Individuelle Websites, Online-Shops, Web-Apps und KI-Integrationen — klar gestaltet, schnell umgesetzt und auf Kundenanfragen ausgerichtet.'
                  : 'Custom websites, online stores, web apps, and practical AI integrations designed to turn visitors into real inquiries.'}
              </p>

              <div className="hero-ctas">
                <MagneticButton
                  className="btn-primary-cine"
                  onClick={() => scrollTo('#contact')}
                  cursorLabel="DEMO"
                >
                  {isDe ? 'Kostenlose Demo anfragen' : 'Request a free demo'}
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </MagneticButton>
                <MagneticButton
                  className="btn-ghost-cine"
                  onClick={() => scrollTo('#work')}
                  cursorLabel="WORK"
                >
                  {isDe ? 'Zehn Konzepte ansehen' : 'Explore ten concepts'}
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Scroll-Velocity Kinetic Marquee */}
        <section className="marquee-band" aria-hidden="true">
          <div className="marquee-row" ref={marqueeTopRef}>
            <span>E-commerce &nbsp;&nbsp; Web applications &nbsp;&nbsp; AI workflows &nbsp;&nbsp; Responsive UI &nbsp;&nbsp; Dashboards &nbsp;&nbsp;</span>
            <span>E-commerce &nbsp;&nbsp; Web applications &nbsp;&nbsp; AI workflows &nbsp;&nbsp; Responsive UI &nbsp;&nbsp; Dashboards &nbsp;&nbsp;</span>
          </div>
          <div className="marquee-row marquee-outline" ref={marqueeBotRef}>
            <span>Three.js &nbsp;&nbsp; React &nbsp;&nbsp; GSAP ScrollTrigger &nbsp;&nbsp; Lenis physics &nbsp;&nbsp; WhatsApp booking &nbsp;&nbsp;</span>
            <span>Three.js &nbsp;&nbsp; React &nbsp;&nbsp; GSAP ScrollTrigger &nbsp;&nbsp; Lenis physics &nbsp;&nbsp; WhatsApp booking &nbsp;&nbsp;</span>
          </div>
        </section>

        {/* 3. Horizontal Scrolling 3D Concept Showcase */}
        <section className="horizontal-section" id="work" ref={hSectionRef}>
          <div className="h-header">
            <div>
              <p className="section-label">{isDe ? 'Konzept-Demonstrationen' : 'Concept demonstrations'}</p>
              <h2>
                {isDe ? 'Zehn eigenständige Branchen-Konzepte' : 'Ten distinct interactive concepts'}
              </h2>
            </div>
            <p className="h-sub">
              {isDe
                ? 'Alle Demos sind eigenständige Konzept-Demonstrationen ohne Auftraggeber-Verbindung. Vertikal scrollen gleitet horizontal durch die Projekte.'
                : 'Every piece below is a labeled concept demonstration rather than a real client contract. Scroll vertically to move horizontally across all ten demos.'}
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

        {/* 4. Interactive Services & Live Mini-Mockups */}
        <section className="services-section" id="services">
          <div className="section-shell">
            <div className="reveal-once section-head-split">
              <div>
                <p className="section-label">{isDe ? 'Leistungen für kleine Unternehmen' : 'Built for small businesses'}</p>
                <h2>{isDe ? 'Was Sie konkret bekommen' : 'Interactive capability previews'}</h2>
              </div>
              <p className="section-sub">
                {isDe
                  ? 'Klicken Sie sich durch die sechs Bausteine — jedes Beispiel zeigt eine funktionierende Vorschau direkt im Browser.'
                  : 'Select any capability below to interact with a live miniature preview covering stores, web apps, auth, checkout, and dashboards.'}
              </p>
            </div>
            <ServicesShowcase lang={lang} />
          </div>
        </section>

        {/* 5. Interactive Architecture Lab */}
        <section className="lab-section" id="lab">
          <div className="section-shell">
            <div className="section-head-split">
              <div>
                <p className="section-label">{isDe ? 'System-Architektur' : 'System architecture'}</p>
                <h2>{isDe ? 'Vom Frontend bis zur Automation' : 'Frontend craft meets real workflows'}</h2>
              </div>
              <p className="section-sub">
                {isDe
                  ? 'Wählen Sie einen Knoten im Diagramm, um Architektur und Nutzen für Ihren Betrieb zu erkunden.'
                  : 'Select any node in the graph to inspect how custom interfaces, AI automation, and WhatsApp flows connect.'}
              </p>
            </div>
            <NeuralLab lang={lang} />
          </div>
        </section>

        {/* 6. Filterable Technical Stack */}
        <section className="skills-section" id="skills">
          <div className="section-shell">
            <div className="section-head-split">
              <div>
                <p className="section-label">{isDe ? 'Technologien' : 'Technical stack'}</p>
                <h2>{isDe ? 'Werkzeuge im Einsatz' : 'Tools in production'}</h2>
              </div>

              <div className="skill-filters" role="group" aria-label={isDe ? 'Skills filtern' : 'Filter skills'}>
                {[
                  ['all', isDe ? 'Alle' : 'All'],
                  ['ai', 'AI & ML'],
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
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.24 }}
                  className={`skill-chip domain-${skill.domain}`}
                >
                  {skill.name}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 7. Final Contact Stage */}
        <section className="contact-stage" id="contact">
          <div className="section-shell contact-inner">
            <p className="section-label">{isDe ? 'Kostenlose Konzept-Demo' : 'Free website demo'}</p>
            <h2 className="contact-mega">
              {isDe ? 'Lassen Sie uns Ihr Projekt bauen' : 'Let us build your next site'}
            </h2>
            <p className="contact-sub">
              {isDe
                ? 'Beschreiben Sie kurz Ihren Betrieb — Sie erhalten eine konkrete Konzept-Vorschau, bevor Sie sich entscheiden.'
                : 'Share a short summary of your business and goals to receive a tailored homepage concept before committing.'}
            </p>

            <div className="contact-btn-row">
              {SITE_CONFIG.contactEmail ? (
                <MagneticButton
                  as="a"
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=Free%20website%20demo%20request`}
                  className="btn-primary-cine"
                  cursorLabel="EMAIL"
                >
                  <Mail size={16} strokeWidth={1.7} /> {isDe ? 'Demo per E-Mail anfragen' : 'Request demo by email'}
                </MagneticButton>
              ) : (
                <MagneticButton
                  className="btn-primary-cine"
                  onClick={copyDemoBrief}
                  cursorLabel="BRIEF"
                >
                  {copiedBrief ? <Check size={16} strokeWidth={1.8} /> : <Copy size={16} strokeWidth={1.7} />}
                  {copiedBrief ? (isDe ? 'Vorlage kopiert' : 'Brief copied') : isDe ? 'Demo-Anfragevorlage kopieren' : 'Copy free demo brief'}
                </MagneticButton>
              )}

              <MagneticButton
                as="a"
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-cine"
                cursorLabel="GITHUB"
              >
                <GitHubIcon /> GitHub (@AhireRohit)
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
                  <LinkedInIcon /> LinkedIn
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
                  <FileText size={16} strokeWidth={1.7} /> Resume
                </MagneticButton>
              )}

              <MagneticButton
                className="btn-ghost-cine"
                onClick={copyPortfolioUrl}
                cursorLabel="COPY"
              >
                {copiedUrl ? <Check size={15} strokeWidth={1.8} /> : <Copy size={15} strokeWidth={1.7} />}
                {copiedUrl ? (isDe ? 'Link kopiert' : 'URL copied') : isDe ? 'Link kopieren' : 'Copy portfolio URL'}
              </MagneticButton>
            </div>

            {!SITE_CONFIG.contactEmail && (
              <p className="config-note">
                {isDe ? (
                  <>
                    Eigene E-Mail, LinkedIn, WhatsApp und Lebenslauf-PDF können zentral in <code>src/site-config.js</code> eingetragen werden.
                  </>
                ) : (
                  <>
                    Add your real email, LinkedIn URL, WhatsApp number, and resume PDF inside <code>src/site-config.js</code>.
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
          <span>{SITE_CONFIG.location}</span>
          {clock && <span className="tabular">{clock} CET</span>}
        </div>

        <button
          type="button"
          className="term-trigger"
          onClick={() => setTermOpen(true)}
          data-cursor="CMD"
          title={isDe ? 'Terminal öffnen (oder "rohit" tippen)' : 'Open terminal (or type "rohit")'}
        >
          <Terminal size={13} strokeWidth={1.7} />
          <span>Terminal</span>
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
