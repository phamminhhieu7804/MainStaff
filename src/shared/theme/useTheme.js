import { useCallback, useEffect, useState } from 'react';
import { applyThemeToDom, revealThemeChange } from './themeReveal.js';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'light';
}

/**
 * Shared light/dark theme hook synced with circular reveal transitions.
 */
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (event) => {
      const triggerEl = event?.currentTarget || null;
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      revealThemeChange(nextTheme, triggerEl, setTheme);
    },
    [theme]
  );

  const selectTheme = useCallback(
    (nextTheme, triggerEl = null) => {
      if (nextTheme === theme) return;
      revealThemeChange(nextTheme, triggerEl, setTheme);
    },
    [theme]
  );

  return { theme, isDark: theme === 'dark', toggleTheme, selectTheme };
}
