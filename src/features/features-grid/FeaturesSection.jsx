// Lucian UX/UI Prompt #228 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#228
import { useEffect, useRef } from 'react';
import { FEATURES_LIST } from './featuresData.js';
import './spotlight-cards.css';

/**
 * Bento feature grid featuring shared cursor-lit border illumination (#228).
 */
export function FeaturesSection() {
  const rootRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = cardRefs.current.filter(Boolean);

    const pointer = { x: -500, y: -500 };
    let opacity = 0;
    let targetOpacity = 0;
    let raf = 0;
    let last = 0;

    const apply = () => {
      const rb = root.getBoundingClientRect();
      cards.forEach((el) => {
        const r = el.getBoundingClientRect();
        const lx = pointer.x - (r.left - rb.left);
        const ly = pointer.y - (r.top - rb.top);
        el.style.setProperty('--cx', `${lx.toFixed(1)}px`);
        el.style.setProperty('--cy', `${ly.toFixed(1)}px`);
        el.style.setProperty('--o', opacity.toFixed(3));
        const inner = el.firstElementChild;
        if (inner) {
          inner.style.setProperty('--cx', `${(lx - 1.5).toFixed(1)}px`);
          inner.style.setProperty('--cy', `${(ly - 1.5).toFixed(1)}px`);
        }
      });
    };

    const frame = (now) => {
      raf = 0;
      if (!root.isConnected) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      opacity += (targetOpacity - opacity) * (rm ? 1 : Math.min(1, dt * (targetOpacity ? 9 : 2.6)));
      apply();
      if (Math.abs(targetOpacity - opacity) > 0.005) {
        raf = requestAnimationFrame(frame);
      }
    };

    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e) => {
      const b = root.getBoundingClientRect();
      pointer.x = e.clientX - b.left;
      pointer.y = e.clientY - b.top;
      targetOpacity = 1;
      apply();
      kick();
    };

    const onLeave = () => {
      targetOpacity = 0;
      kick();
    };

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    apply();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="apple-reveal mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2
            className="apple-headline text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--sc-ink)' }}
          >
            Đầy đủ công cụ cho quán vận hành mỗi ngày
          </h2>
        </div>
        <p className="apple-subhead max-w-sm text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
          Tất cả tính năng cần thiết từ chấm công nhân sự đến gọi món và tính lương trong cùng một nền tảng.
        </p>
      </div>

      <div ref={rootRef} className="u228-grid" role="list" aria-label="Danh sách tính năng chính">
        {FEATURES_LIST.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              ref={(node) => {
                cardRefs.current[idx] = node;
              }}
              className={`u228-c ${item.spanWide ? 'u228-c--wide' : ''}`}
              role="listitem"
            >
              <div className="u228-in">
                <div className="flex items-center justify-between gap-3">
                  <span className="u228-ic">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-semibold font-mono-tech"
                    style={{
                      background: 'var(--sc-surface-2)',
                      color: 'var(--sc-ink-muted)',
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="mt-auto pt-4">
                  <h3 className="text-xl font-bold tracking-[-0.02em]" style={{ color: 'var(--sc-ink)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--sc-ink-soft)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
