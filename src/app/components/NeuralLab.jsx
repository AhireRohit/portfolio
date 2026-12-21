import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LAB_NODES } from '../data.js';

export default function NeuralLab({ lang }) {
  const [activeId, setActiveId] = useState(LAB_NODES[0].id);
  const active = LAB_NODES.find((n) => n.id === activeId) || LAB_NODES[0];

  return (
    <div className="neural-lab">
      <div className="lab-graph" style={{ '--lab-accent': active.accent }}>
        <svg className="lab-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="50" y1="50" x2="20" y2="30" className={activeId === 'web' ? 'is-hot' : ''} />
          <line x1="50" y1="50" x2="78" y2="26" className={activeId === 'ai' ? 'is-hot' : ''} />
          <line x1="50" y1="50" x2="26" y2="74" className={activeId === 'whatsapp' ? 'is-hot' : ''} />
          <line x1="50" y1="50" x2="76" y2="76" className={activeId === 'ml' ? 'is-hot' : ''} />
          <line x1="20" y1="30" x2="78" y2="26" className="is-subtle" />
          <line x1="26" y1="74" x2="76" y2="76" className="is-subtle" />
        </svg>

        <div className="lab-core" aria-hidden="true">
          <span>CORE</span>
          <strong>RA·OS</strong>
        </div>

        {LAB_NODES.map((node) => {
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              className={`lab-node ${isActive ? 'is-active' : ''}`}
              style={{ left: `${node.x}%`, top: `${node.y}%`, '--node-color': node.accent }}
              onClick={() => setActiveId(node.id)}
              onMouseEnter={() => setActiveId(node.id)}
              data-cursor="LAB"
              aria-pressed={isActive}
            >
              <span className="node-code">{node.code}</span>
              <span className="node-label">{node.label[lang]}</span>
            </button>
          );
        })}
      </div>

      <div className="lab-inspector" style={{ '--lab-accent': active.accent }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <span className="lab-code-pill">{active.code}</span>
            <h3>{active.label[lang]}</h3>
            <p className="lab-summary">{active.summary[lang]}</p>
            <ul className="lab-bullets">
              {active.bullets[lang].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="lab-note">
              {lang === 'de'
                ? 'Leistungsspektrum — die fünf verlinkten Demos sind reine Frontend-Konzepte ohne Live-KI oder Live-Buchung.'
                : 'Offered capabilities — the five linked demos are standalone front-end concepts without live AI or booking.'}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
