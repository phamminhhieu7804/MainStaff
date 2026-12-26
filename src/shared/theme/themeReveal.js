// Circular-reveal theme transition engine adapted from Lucian UX/UI Prompt #219
// MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#219

/**
 * Applies the selected theme immediately to documentElement, storage, and meta theme-color.
 * @param {'light'|'dark'} nextTheme
 */
export function applyThemeToDom(nextTheme) {
  document.documentElement.setAttribute('data-theme', nextTheme);
  try {
    localStorage.setItem('staff-saas-apple-theme', nextTheme);
  } catch {
    // Storage may be unavailable in restricted contexts
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', nextTheme === 'dark' ? '#1D1C21' : '#F5F5F7');
  }
}

/**
 * Runs a radial clip-path reveal starting from the trigger element's center
 * using the View Transitions API when supported.
 * @param {'light'|'dark'} nextTheme
 * @param {HTMLElement|null} triggerEl
 * @param {(theme: 'light'|'dark') => void} setState
 */
export function revealThemeChange(nextTheme, triggerEl, setState) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const commit = () => {
    applyThemeToDom(nextTheme);
    setState(nextTheme);
  };

  if (
    prefersReduced ||
    typeof document === 'undefined' ||
    typeof document.startViewTransition !== 'function'
  ) {
    commit();
    return;
  }

  const rect = triggerEl
    ? triggerEl.getBoundingClientRect()
    : { left: window.innerWidth - 48, top: 32, width: 0, height: 0 };
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const endRadius = Math.hypot(
    Math.max(cx, window.innerWidth - cx),
    Math.max(cy, window.innerHeight - cy)
  );

  const transition = document.startViewTransition(commit);

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${cx}px ${cy}px)`,
            `circle(${endRadius}px at ${cx}px ${cy}px)`,
          ],
        },
        {
          duration: 680,
          easing: 'cubic-bezier(.65, 0, .35, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      // Fallback already applied inside commit
    });
}
