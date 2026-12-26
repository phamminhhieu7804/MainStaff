import { useEffect } from 'react';

/**
 * Observes `.apple-reveal` blocks and reveals them smoothly with Apple keynote easing.
 * Also marks blocks scrolled past during anchor jumps so nothing stays hidden.
 */
export function useAppleReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.apple-reveal'));
    if (!nodes.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return undefined;
    }

    const revealPassed = () => {
      nodes.forEach((node) => {
        if (node.classList.contains('is-in')) return;
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          node.classList.add('is-in');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    revealPassed();
    window.addEventListener('scroll', revealPassed, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealPassed);
    };
  }, []);
}
