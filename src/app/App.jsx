import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, FileText, MessageCircle } from 'lucide-react';

import { SITE_CONFIG } from '../site-config.js';
import { PROJECTS, SKILLS } from './data.js';
import WebGLBackground from './components/WebGLBackground.jsx';
import MagneticButton from './components/MagneticButton.jsx';
import ProjectCard3D from './components/ProjectCard3D.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import ServicesShowcase from './components/ServicesShowcase.jsx';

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

const WhatsAppLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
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
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [clock, setClock] = useState('');

  const hSectionRef = useRef(null);
  const hTrackRef = useRef(null);
  const lenisRef = useRef(null);

  const projectCount = PROJECTS.length;
  const isDe = lang === 'de';

  const whatsappHref = useMemo(() => {
    const msg = isDe
      ? 'Hallo Rohit, ich interessiere mich für eine Website für mein Unternehmen.'
      : 'Hello Rohit, I am interested in a website for my business.';
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [isDe]);

  const emailHref = useMemo(() => {
    const subject = isDe ? 'Anfrage für eine Website' : 'Website project inquiry';
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}`;
  }, [isDe]);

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
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Berlin',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const raf = (timeSeconds) => {
      // GSAP ticker passes time in seconds; Lenis expects milliseconds.
      lenis.raf(timeSeconds * 1000);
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
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getScrollDist()}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      gsap.from('.reveal-once', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#services',
          start: 'top 84%',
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
      lenisRef.current.scrollTo(el, { duration: 0.8, offset: -16, force: true });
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
      // clipboard unavailable
    }
  };

  return (
    <div className="app-shell">
      <WebGLBackground reducedMotion={reducedMotion} />

      <a className="skip-link" href="#work">
        {isDe ? 'Zu den Projekten springen' : 'Skip to concept projects'}
      </a>

      <header className="cine-header">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#top');
          }}
        >
          <strong>{SITE_CONFIG.brandName}</strong>
        </a>

        <nav className="cine-nav" aria-label={isDe ? 'Hauptnavigation' : 'Primary navigation'}>
          <button type="button" onClick={() => scrollTo('#work')}>
            {isDe ? 'Projekte' : 'Projects'}
          </button>
          <button type="button" onClick={() => scrollTo('#services')}>
            {isDe ? 'Leistungen' : 'Services'}
          </button>
          <button type="button" onClick={() => scrollTo('#about')}>
            {isDe ? 'Über mich' : 'About'}
          </button>
          <button type="button" onClick={() => scrollTo('#contact')}>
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
        </div>
      </header>

      <main id="top">
        {/* 1. Hero */}
        <section className="hero-stage">
          <div className="hero-content">
            <motion.p
              className="hero-role"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 0.08, duration: 0.45 }}
            >
              {SITE_CONFIG.role[lang]}
            </motion.p>

            <h1 className="hero-headline">
              <span className="hl-row">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: reducedMotion ? 0 : 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isDe ? 'Websites, die neue' : 'Websites built to bring'}
                </motion.span>
              </span>
              <span className="hl-row hl-indent">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: reducedMotion ? 0 : 0.22, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isDe ? 'Kunden für Sie gewinnen' : 'small businesses customers'}
                </motion.span>
              </span>
            </h1>

            <motion.div
              className="hero-bottom-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 0.32, duration: 0.5 }}
            >
              <p className="hero-lead">
                {isDe
                  ? 'Ich entwickle moderne Websites, Online-Shops und praktische Buchungs- sowie Anfrage-Lösungen für kleine Unternehmen. Klar gestaltet, mobil optimal nutzbar und direkt auf Anfragen ausgerichtet.'
                  : 'I build modern websites, online stores, and practical booking and inquiry workflows for small businesses. Clear to read, fast on phones, and designed to turn visitors into real requests.'}
              </p>

              <div className="hero-ctas">
                <MagneticButton
                  as="a"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-cine"
                >
                  <MessageCircle size={16} strokeWidth={1.8} />
                  {isDe ? 'Per WhatsApp schreiben' : 'Message on WhatsApp'}
                </MagneticButton>
                <MagneticButton
                  className="btn-ghost-cine"
                  onClick={() => scrollTo('#work')}
                >
                  {isDe ? `${projectCount} Konzepte ansehen` : `View ${projectCount} concepts`}
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Horizontal Scrolling Concept Showcase */}
        <section className="horizontal-section" id="work" ref={hSectionRef}>
          <div className="h-header">
            <div>
              <p className="section-label">{isDe ? 'Konzept-Demonstrationen' : 'Concept demonstrations'}</p>
              <h2>
                {isDe
                  ? `${projectCount} eigenständige Branchen-Konzepte`
                  : `${projectCount} distinct industry concepts`}
              </h2>
            </div>
            <p className="h-sub">
              {isDe
                ? `Alle ${projectCount} Websites sind eigenständige Konzept-Demonstrationen und keine bezahlten Kundenaufträge. Jede Demo enthält einen regelbasierten FAQ-Chat und eine WhatsApp-Übergabe.`
                : `All ${projectCount} sites below are independent concept demonstrations rather than client contracts. Each demo includes a rule-based FAQ chat and a WhatsApp inquiry flow.`}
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

        {/* 3. Interactive Services & Live Mini-Mockups */}
        <section className="services-section" id="services">
          <div className="section-shell">
            <div className="reveal-once section-head-split">
              <div>
                <p className="section-label">{isDe ? 'Leistungen für kleine Unternehmen' : 'Built for small businesses'}</p>
                <h2>{isDe ? 'Praktische Lösungen für Ihren Alltag' : 'Practical solutions for your business'}</h2>
              </div>
              <p className="section-sub">
                {isDe
                  ? 'Wählen Sie einen Baustein, um direkt im Browser zu testen, wie Online-Shops, Buchungen, Kundenkonten und Übersichten funktionieren.'
                  : 'Select any option below to try a working preview for online stores, booking flows, customer accounts, and internal dashboards.'}
              </p>
            </div>
            <ServicesShowcase lang={lang} projectCount={projectCount} />
          </div>
        </section>

        {/* 4. Editorial About Me Section */}
        <section className="about-section" id="about">
          <div className="section-shell about-grid">
            <div className="about-portrait-wrap">
              <img
                src={SITE_CONFIG.portraitUrl}
                alt={SITE_CONFIG.fullName}
                className="about-portrait"
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="about-copy">
              <p className="section-label">{isDe ? 'Über mich' : 'About me'}</p>
              <h2>{SITE_CONFIG.fullName}</h2>
              <p className="about-lead">
                {isDe
                  ? 'Ich bin Rohit Ahire, ein unabhängiger Webentwickler mit Sitz in Deutschland. Ich entwickle moderne Websites, Online-Shops und individuelle digitale Lösungen für kleine Unternehmen.'
                  : 'I am Rohit Ahire, an independent web developer based in Germany. I build modern websites, online stores, and custom digital solutions for small businesses.'}
              </p>
              <p className="about-body">
                {isDe
                  ? 'Mein Fokus liegt auf Ergebnissen, die im Tagesgeschäft helfen: einen professionellen Online-Auftritt aufbauen, mehr Kunden gewinnen, Produkte online verkaufen, Termine digital annehmen und wiederkehrende Fragen zuverlässig beantworten.'
                  : 'My focus is on practical results that help run a business day to day: building a professional online presence, attracting more customers, selling products online, accepting bookings, and handling repetitive inquiries reliably.'}
              </p>
              <p className="about-body">
                {isDe
                  ? 'Alle gezeigten Demos sind Funktionskonzepte mit regelbasierten FAQ-Chatbots. Wenn ein Unternehmen weitergehende Automatisierung benötigt, richte ich auf Wunsch optionale Live-KI-Integrationen ein.'
                  : 'Every demo on this site is a working concept featuring a rule-based FAQ chatbot. When a business needs broader automation, I also build optional live AI integrations tailored to your actual workflow.'}
              </p>

              <div className="about-actions">
                <MagneticButton as="a" href={emailHref} className="btn-primary-cine">
                  <Mail size={16} strokeWidth={1.7} />
                  {SITE_CONFIG.contactEmail}
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-cine"
                >
                  <MessageCircle size={16} strokeWidth={1.7} />
                  {SITE_CONFIG.whatsappDisplay}
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Filterable Capabilities */}
        <section className="skills-section" id="skills">
          <div className="section-shell">
            <div className="section-head-split">
              <div>
                <p className="section-label">{isDe ? 'Schwerpunkte' : 'What I deliver'}</p>
                <h2>{isDe ? 'Leistungen im Überblick' : 'Core capabilities'}</h2>
              </div>

              <div className="skill-filters" role="group" aria-label={isDe ? 'Schwerpunkte filtern' : 'Filter capabilities'}>
                {[
                  ['all', isDe ? 'Alle' : 'All'],
                  ['web', isDe ? 'Websites' : 'Websites'],
                  ['commerce', isDe ? 'Online-Shops' : 'E-commerce'],
                  ['apps', isDe ? 'Buchung & Tools' : 'Booking & tools'],
                  ['automation', isDe ? 'Chat & Automation' : 'Chat & automation'],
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
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="skill-chip"
                >
                  {skill.name}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6. Final Contact Stage */}
        <section className="contact-stage" id="contact">
          <div className="section-shell contact-inner">
            <p className="section-label">{isDe ? 'Unverbindliches Gespräch' : 'Get in touch'}</p>
            <h2 className="contact-mega">
              {isDe ? 'Starten wir Ihr Projekt' : 'Ready to build your website?'}
            </h2>
            <p className="contact-sub">
              {isDe
                ? 'Schreiben Sie mir kurz per E-Mail oder WhatsApp, was Ihr Unternehmen braucht. Ich antworte persönlich und mache Ihnen einen klaren Vorschlag.'
                : 'Send a short message by email or WhatsApp describing what your business needs. I will reply directly with a clear recommendation and timeline.'}
            </p>

            <div className="contact-btn-row">
              <MagneticButton as="a" href={emailHref} className="btn-primary-cine">
                <Mail size={16} strokeWidth={1.7} />
                {isDe ? 'E-Mail senden' : 'Send an email'}
              </MagneticButton>

              <MagneticButton
                as="a"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-cine"
              >
                <MessageCircle size={16} strokeWidth={1.7} />
                WhatsApp ({SITE_CONFIG.whatsappDisplay})
              </MagneticButton>

              <MagneticButton
                as="a"
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-cine"
              >
                <GitHubIcon /> GitHub
              </MagneticButton>

              {SITE_CONFIG.linkedinUrl && (
                <MagneticButton
                  as="a"
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-cine"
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
                >
                  <FileText size={16} strokeWidth={1.7} /> Resume
                </MagneticButton>
              )}

              <MagneticButton className="btn-ghost-cine" onClick={copyPortfolioUrl}>
                {copiedUrl ? <Check size={15} strokeWidth={1.8} /> : <Copy size={15} strokeWidth={1.7} />}
                {copiedUrl ? (isDe ? 'Link kopiert' : 'Link copied') : isDe ? 'Link kopieren' : 'Copy link'}
              </MagneticButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="cine-footer">
        <div className="footer-left">
          <span>© 2026 {SITE_CONFIG.fullName}</span>
          <span>{SITE_CONFIG.location}</span>
          {clock && <span className="tabular">{clock} CET</span>}
        </div>
        <div className="footer-links">
          <a href={emailHref}>{SITE_CONFIG.contactEmail}</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            {SITE_CONFIG.whatsappDisplay}
          </a>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
      />

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label={
          isDe
            ? `Beratung per WhatsApp (${SITE_CONFIG.whatsappDisplay})`
            : `WhatsApp consultation (${SITE_CONFIG.whatsappDisplay})`
        }
      >
        <span className="wa-float-icon">
          <WhatsAppLogo />
        </span>
        <span className="wa-float-label" aria-hidden="true">
          {isDe ? 'Beratung' : 'consultation'}
        </span>
      </a>
    </div>
  );
}
