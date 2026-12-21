import { useEffect, useState } from 'react';

export default function CustomCursor({ reducedMotion }) {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);

    let raf;
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') : '');
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => {
      tx = -100;
      ty = -100;
      setLabel('');
    };

    const loop = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      setPos({ x: cx, y: cy });
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('mouseleave', leave);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  const isExpanded = Boolean(label);

  return (
    <div
      className={`custom-cursor ${isExpanded ? 'is-expanded' : ''} ${pressed ? 'is-pressed' : ''}`}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      aria-hidden="true"
    >
      {isExpanded && <span className="cursor-label">{label}</span>}
    </div>
  );
}
