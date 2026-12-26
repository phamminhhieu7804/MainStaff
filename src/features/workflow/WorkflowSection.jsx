// Lucian UX/UI Prompt #416 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#416
import { useEffect, useRef, useState } from 'react';
import { WORKFLOW_STEPS } from './workflowData.js';
import { ThermalReceipt } from './ThermalReceipt.jsx';
import './workflow-tabs.css';

/**
 * Scroll-linked workflow showing clear F&B steps alongside an interactive receipt preview.
 */
export function WorkflowSection() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const thumbRef = useRef(null);
  const tabRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.25);
  const userPinnedRef = useRef(false);

  const moveThumb = (index, dir) => {
    const tl = listRef.current;
    const th = thumbRef.current;
    const btn = tabRefs.current[index];
    if (!tl || !th || !btn) return;
    const width = tl.clientWidth;
    th.style.setProperty('--tl', dir > 0 ? '0.6s' : '0.36s');
    th.style.setProperty('--tr', dir > 0 ? '0.36s' : '0.6s');
    th.style.setProperty('--l', `${btn.offsetLeft}px`);
    th.style.setProperty('--r', `${Math.max(4, width - btn.offsetLeft - btn.offsetWidth)}px`);
  };

  const selectStep = (nextIndex, fromUser = true, focus = false) => {
    if (fromUser) userPinnedRef.current = true;
    const dir = nextIndex >= activeIndex ? 1 : -1;
    setActiveIndex(nextIndex);
    moveThumb(nextIndex, dir);
    if (focus && tabRefs.current[nextIndex]) {
      tabRefs.current[nextIndex].focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    moveThumb(activeIndex, 1);
    const onResize = () => moveThumb(activeIndex, 1);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onScroll = () => {
      if (rm) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.75);
      const raw = (-rect.top + window.innerHeight * 0.15) / total;
      const clamped = Math.min(1, Math.max(0, raw));
      setScrollProgress(clamped);

      if (!userPinnedRef.current) {
        const idx = Math.min(
          WORKFLOW_STEPS.length - 1,
          Math.floor(clamped * WORKFLOW_STEPS.length)
        );
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleKeyDown = (e) => {
    const len = WORKFLOW_STEPS.length;
    const next =
      e.key === 'ArrowRight'
        ? activeIndex + 1
        : e.key === 'ArrowLeft'
          ? activeIndex - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? len - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    selectStep((next + len) % len, true, true);
  };

  const current = WORKFLOW_STEPS[activeIndex];

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="relative scroll-mt-24 border-t py-20 lg:py-28"
      style={{ borderColor: 'var(--sc-line)', background: 'var(--sc-surface-2)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="apple-reveal mb-12 max-w-2xl">
          <h2
            className="apple-headline text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--sc-ink)' }}
          >
            Mọi thao tác trong quán diễn ra mượt mà trên một hệ thống
          </h2>
          <p className="apple-subhead mt-4 text-base sm:text-lg" style={{ color: 'var(--sc-ink-soft)' }}>
            Nhấn từng bước bên dưới hoặc cuộn trang để xem cách Staff SaaS vận hành từ lúc khách gọi món đến khi gửi hóa đơn.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="ux lg:col-span-7">
            <div
              ref={listRef}
              className="u416-tl"
              role="tablist"
              aria-label="Các bước hoạt động"
              onKeyDown={handleKeyDown}
            >
              <span ref={thumbRef} className="u416-th" aria-hidden="true" />
              {WORKFLOW_STEPS.map((step, i) => (
                <button
                  key={step.id}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  className="u416-tab"
                  aria-selected={i === activeIndex}
                  tabIndex={i === activeIndex ? 0 : -1}
                  onClick={() => selectStep(i, true, false)}
                >
                  {step.tabLabel}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              className="apple-card mt-5 rounded-[28px] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span style={{ color: 'var(--sc-accent)' }}>{current.endpoint}</span>
                <span
                  className="rounded-full px-2.5 py-0.5 font-semibold"
                  style={{ background: 'var(--sc-jade-soft)', color: 'var(--sc-jade)' }}
                >
                  {current.latency}
                </span>
              </div>

              <h3
                className="mt-4 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl"
                style={{ color: 'var(--sc-ink)' }}
              >
                {current.shortTitle}
              </h3>

              <p
                className="mt-3 max-w-[58ch] text-base leading-relaxed"
                style={{ color: 'var(--sc-ink-soft)' }}
              >
                {current.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: 'var(--sc-line)',
                      background: 'var(--sc-surface-2)',
                    }}
                  >
                    <p className="text-xs font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
                      {m.label}
                    </p>
                    <p className="mt-1 text-lg font-extrabold" style={{ color: 'var(--sc-ink)' }}>
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="mb-2 flex justify-between text-xs font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
                  <span>Minh họa quy trình</span>
                  <span className="font-mono-tech">{current.progressPct}%</span>
                </div>
                <div className="u416-bar">
                  <i style={{ transform: `scaleX(${current.progressPct / 100})` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <ThermalReceipt stepIndex={activeIndex} progress={scrollProgress} />
          </div>
        </div>
      </div>
    </section>
  );
}
