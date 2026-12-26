// Lucian UX/UI Prompt #002 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#002
import { useRef } from 'react';
import './magnetic-button.css';

/**
 * Magnetic arrow CTA anchor/button adapted from Lucian #002.
 */
export function MagneticButton({ href, label, external = false, className = '' }) {
  const wrapRef = useRef(null);
  const magRef = useRef(null);
  const txtRef = useRef(null);
  const orbRef = useRef(null);

  const handleMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const btn = magRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const p = Math.max(0, 1 - Math.hypot(dx, dy) / 220);
    btn.style.translate = `${(dx * 0.12 * p).toFixed(1)}px ${(dy * 0.2 * p).toFixed(1)}px`;
    if (txtRef.current) {
      txtRef.current.style.translate = `${(dx * 0.05 * p).toFixed(1)}px ${(dy * 0.07 * p).toFixed(1)}px`;
    }
    if (orbRef.current) {
      orbRef.current.style.translate = `${(dx * 0.09 * p).toFixed(1)}px ${(dy * 0.13 * p).toFixed(1)}px`;
    }
  };

  const handleLeave = () => {
    if (magRef.current) magRef.current.style.translate = '0px 0px';
    if (txtRef.current) txtRef.current.style.translate = '0px 0px';
    if (orbRef.current) orbRef.current.style.translate = '0px 0px';
  };

  return (
    <div
      ref={wrapRef}
      className={`ux u002 ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div ref={magRef} className="u002-mag">
        <a
          className="u002-btn"
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
        >
          <span className="u002-fill" aria-hidden="true" />
          <span ref={txtRef} className="u002-txt">
            {label}
          </span>
          <span ref={orbRef} className="u002-orb" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
            <svg viewBox="0 0 24 24">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}
