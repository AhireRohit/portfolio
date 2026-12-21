import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard3D({ project, lang, onSelect }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e) => {
    if (!ref.current || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 13,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <article
      ref={ref}
      className="project-card-3d"
      data-cursor="VIEW"
      style={{
        '--card-accent': project.accent,
        '--gx': `${tilt.gx}%`,
        '--gy': `${tilt.gy}%`,
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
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
      <div className="card-sheen" aria-hidden="true" />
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
