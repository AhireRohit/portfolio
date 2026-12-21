import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, MapPin } from 'lucide-react';

export default function ProjectModal({ project, projects, lang, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = projects.findIndex((p) => p.id === project.id);
        onNavigate(projects[(idx + 1) % projects.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = projects.findIndex((p) => p.id === project.id);
        onNavigate(projects[(idx - 1 + projects.length) % projects.length]);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, projects, onClose, onNavigate]);

  const idx = project ? projects.findIndex((p) => p.id === project.id) : -1;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
        >
          <motion.div
            className="modal-shell"
            style={{ '--modal-accent': project.accent }}
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-topbar">
              <span className="modal-meta">
                {project.index} · {project.category[lang]}
              </span>
              <div className="modal-nav-group">
                <button
                  type="button"
                  className="modal-icon-btn"
                  aria-label={lang === 'de' ? 'Vorheriges Projekt' : 'Previous project'}
                  onClick={() => onNavigate(projects[(idx - 1 + projects.length) % projects.length])}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="modal-icon-btn"
                  aria-label={lang === 'de' ? 'Nächstes Projekt' : 'Next project'}
                  onClick={() => onNavigate(projects[(idx + 1) % projects.length])}
                >
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="modal-icon-btn modal-close"
                  aria-label={lang === 'de' ? 'Schließen' : 'Close preview'}
                  onClick={onClose}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="modal-stage">
              <div className="modal-images">
                <img src={project.desktopImg} alt={`${project.name} fullscreen desktop view`} className="modal-desktop" />
                <img src={project.mobileImg} alt={`${project.name} mobile view`} className="modal-mobile" />
              </div>

              <div className="modal-details">
                <h2>{project.name}</h2>
                <p className="modal-address">
                  <MapPin size={14} /> {project.address}
                </p>
                <p className="modal-tagline">{project.tagline[lang]}</p>

                <div className="modal-grid">
                  <div>
                    <h4>{lang === 'de' ? 'Kundenbedarf' : 'Customer Need'}</h4>
                    <p>{project.need[lang]}</p>
                  </div>
                  <div>
                    <h4>{lang === 'de' ? 'Designentscheidungen' : 'Design Direction'}</h4>
                    <p>{project.design[lang]}</p>
                  </div>
                  <div>
                    <h4>{lang === 'de' ? 'Hauptinteraktion' : 'Core Interaction'}</h4>
                    <p>{project.interaction[lang]}</p>
                  </div>
                </div>

                <div className="modal-stack">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>

                <div className="modal-actions">
                  <a href={project.href} className="btn-primary-cine" data-cursor="LAUNCH">
                    {lang === 'de' ? 'Live-Demo starten' : 'Launch Live Demo'} <ArrowUpRight size={17} />
                  </a>
                  <span className="modal-hint">
                    {lang === 'de' ? 'Pfeiltasten wechseln · ESC schließt' : 'Arrow keys switch · ESC closes'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
