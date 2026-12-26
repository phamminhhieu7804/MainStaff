import { useEffect, useState } from 'react';

/**
 * Hairline scroll-craft progress indicator tracking reader depth cleanly.
 */
export function ScrollProgressRail() {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setRatio(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left"
        style={{
          transform: `scaleX(${ratio.toFixed(4)})`,
          background: 'linear-gradient(90deg, var(--sc-accent), var(--sc-jade))',
        }}
      />
    </div>
  );
}
