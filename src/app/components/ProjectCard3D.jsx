import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard3D({ project, lang, onSelect }) {
  return (
    <article
      className="project-card"
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${project.name} — ${lang === 'de' ? 'Vorschau öffnen' : 'Open immersive preview'}`}
    >
      <div className="card-media-wrap">
        <img
          src={project.desktopImg}
          alt={`${project.name} desktop preview`}
          className="card-desktop-img"
          loading="lazy"
        />
        <img
          src={project.mobileImg}
          alt={`${project.name} mobile preview`}
          className="card-mobile-img"
          loading="lazy"
        />
        <span className="card-index">{project.index}</span>
      </div>

      <div className="card-info">
        <div className="card-top-row">
          <span className="card-cat">{project.category[lang]}</span>
          <span className="card-city">{project.city}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.tagline[lang]}</p>
        <div className="card-footer-row">
          <div className="card-stack">
            {project.stack.slice(0, 3).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <span className="card-open-hint">
            {lang === 'de' ? 'Öffnen' : 'Inspect'} <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </article>
  );
}
