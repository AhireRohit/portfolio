import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ reducedMotion, onDone }) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onDone?.();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let raf;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 200);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="preloader-inner">
            <span className="preloader-kicker">AI/ML · CREATIVE WEB · SYSTEMS</span>
            <div className="preloader-name">
              {'ROHIT AHIRE'.split('').map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ delay: idx * 0.032, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={ch === ' ' ? 'preloader-space' : ''}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </div>
            <div className="preloader-bar-wrap">
              <div className="preloader-bar" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
            <span className="preloader-count">{String(progress).padStart(2, '0')}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
