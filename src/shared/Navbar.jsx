// Lucian UX/UI Prompt #412 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#412
import { useEffect, useState } from 'react';
import { ChevronRight, Coffee } from 'lucide-react';
import { ThemeToggle } from './theme/ThemeToggle.jsx';
import { SITE_CONFIG } from './config/siteConfig.js';
import './navbar-mobile.css';

const NAV_LINKS = [
  { href: '#workflow', label: 'Cách hoạt động' },
  { href: '#features', label: 'Tính năng' },
  { href: '#pricing', label: 'Bảng giá' },
  { href: '#faq', label: 'Hỏi đáp' },
  { href: '#contact', label: 'Liên hệ' },
];

/**
 * Floating frosted-glass capsule navbar with opaque spring-animated mobile menu.
 */
export function Navbar({ isDark, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className={`u412-root mx-auto max-w-6xl ${open ? 'is-open' : ''}`}>
        <div className="apple-nav-shell flex h-[60px] items-center justify-between gap-3 rounded-full px-2.5 sm:px-4">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex min-h-[44px] shrink-0 items-center gap-2 pl-1.5 font-extrabold tracking-[-0.025em]"
            style={{ color: 'var(--sc-ink)' }}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ background: 'var(--sc-ink)', color: 'var(--sc-canvas)' }}
            >
              <Coffee className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[15.5px] sm:text-base">
              Staff<span style={{ color: 'var(--sc-accent)' }}>.</span>SaaS
            </span>
          </a>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] font-medium transition-opacity hover:opacity-70"
                style={{ color: 'var(--sc-ink-soft)' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <a
              href={SITE_CONFIG.adminUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 items-center rounded-full px-4 text-[13px] font-bold transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex"
              style={{ background: 'var(--sc-ink)', color: 'var(--sc-canvas)' }}
            >
              Mở AdminStaff
            </a>
            <button
              type="button"
              aria-label={open ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={open}
              aria-controls="mobile-nav-sheet"
              onClick={() => setOpen((v) => !v)}
              className="u412-bg lg:hidden"
            >
              <i aria-hidden="true" />
              <i aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav-sheet"
          aria-label="Điều hướng di động"
          className="u412-sh lg:hidden"
          inert={!open}
        >
          <div>
            <div className="u412-panel">
              <ul className="u412-ln">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.href} style={{ '--i': idx }}>
                    <a href={item.href} onClick={() => setOpen(false)}>
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-45" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={SITE_CONFIG.adminUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="u412-go"
                style={{ '--i': NAV_LINKS.length }}
              >
                Mở AdminStaff
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
