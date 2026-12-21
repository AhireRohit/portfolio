import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../../site-config.js';
import { PROJECTS, SKILLS } from '../data.js';

export default function EasterEggTerminal({ open, onClose, onToggleAurora, auroraMode }) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState([
    'ROHIT_OS // interactive portfolio terminal v2.0',
    'Type "help" to list commands. (Hidden shortcut: Shift+E toggles Aurora Shader)',
  ]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const out = [`> ${raw}`];

    if (cmd === 'help') {
      out.push('Commands: help, projects, skills, github, aurora, clear, exit');
    } else if (cmd === 'projects') {
      PROJECTS.forEach((p) => out.push(`  [${p.index}] ${p.name} — ${p.city} (${p.href})`));
    } else if (cmd === 'skills') {
      out.push('  ' + SKILLS.map((s) => s.name).join(' · '));
    } else if (cmd === 'github') {
      out.push(`  Opening ${SITE_CONFIG.githubUrl}`);
      window.open(SITE_CONFIG.githubUrl, '_blank', 'noopener,noreferrer');
    } else if (cmd === 'aurora') {
      onToggleAurora();
      out.push(`  Aurora WebGL shader mode: ${!auroraMode ? 'ENABLED' : 'DEFAULT'}`);
    } else if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    } else if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      setInput('');
      return;
    } else {
      out.push(`  Unknown command "${cmd}". Try "help".`);
    }

    setLines((prev) => [...prev.slice(-16), ...out]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="term-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="term-window"
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive terminal Easter egg"
          >
            <div className="term-bar">
              <span>TERMINAL // {SITE_CONFIG.firstName}_{SITE_CONFIG.lastName}</span>
              <button type="button" onClick={onClose} aria-label="Close terminal">
                <X size={16} />
              </button>
            </div>
            <div className="term-body">
              {lines.map((l, i) => (
                <pre key={i}>{l}</pre>
              ))}
              <form
                className="term-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  run(input);
                }}
              >
                <span className="term-prompt">$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="help"
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
