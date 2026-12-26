// Lucian UX/UI Prompt #056 & #278 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#056
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, GraduationCap } from 'lucide-react';
import {
  SAMPLE_PLANS,
  YEARLY_DISCOUNT_PCT,
  getBillingPrice,
  getEstimatedPlan,
} from './samplePricingData.js';
import { LiveApiPricingDrawer } from './LiveApiPricingDrawer.jsx';
import './pricing-lucian.css';

function OdometerPrice({ value }) {
  const formatted = `${value.toLocaleString('vi-VN')}đ`;
  return (
    <span className="u056-od" aria-label={formatted}>
      {formatted.split('').map((ch, idx) => {
        if (ch < '0' || ch > '9') return <span key={`${idx}-${ch}`}>{ch}</span>;
        return (
          <span
            key={idx}
            className="u056-col"
            style={{ '--d': ch, '--k': idx }}
            aria-hidden="true"
          >
            {'0123456789'.split('').map((d) => (
              <span key={d}>{d}</span>
            ))}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Transparent pricing with sliding cycle toggle, tilting-bubble seat slider,
 * ONE clear featured tier, and balanced 5x2 duration breakdown.
 */
export function PricingSection({ grouped, sortedTypes, loading, error, retry }) {
  const [isYearly, setIsYearly] = useState(true);
  const [staffCount, setStaffCount] = useState(25);
  const [showLiveApi, setShowLiveApi] = useState(false);

  const knobRef = useRef(null);
  const optRefs = useRef([]);
  const badgeRef = useRef(null);
  const trackRef = useRef(null);
  const lastXRef = useRef(0);
  const [tilt, setTilt] = useState(0);
  const [dragging, setDragging] = useState(false);

  const suggested = getEstimatedPlan(staffCount);
  const estimatedMonthly = getBillingPrice(suggested.monthlyPrice, isYearly);
  const pct = ((staffCount - 5) / (200 - 5)) * 100;

  useEffect(() => {
    const activeBtn = optRefs.current[isYearly ? 1 : 0];
    const knob = knobRef.current;
    if (!activeBtn || !knob) return;
    knob.style.setProperty('--x', `${activeBtn.offsetLeft - 4}px`);
    knob.style.setProperty('--w', `${activeBtn.offsetWidth}px`);
  }, [isYearly]);

  const selectCycle = (yearly) => {
    setIsYearly(yearly);
    if (yearly && badgeRef.current) {
      badgeRef.current.classList.remove('wig');
      void badgeRef.current.offsetWidth;
      badgeRef.current.classList.add('wig');
    }
  };

  const setFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    const raw = 5 + ((clientX - rect.left) / rect.width) * (200 - 5);
    const next = Math.max(5, Math.min(200, Math.round(raw)));
    const dx = clientX - lastXRef.current;
    lastXRef.current = clientX;
    setTilt(Math.max(-10, Math.min(10, dx * 0.45)));
    setStaffCount(next);
  };

  const handleTrackDown = (e) => {
    setDragging(true);
    lastXRef.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on unsupported devices
    }
    setFromClientX(e.clientX);
  };

  const handleTrackUp = () => {
    setDragging(false);
    setTilt(0);
  };

  const handleSliderKey = (e) => {
    const delta =
      e.key === 'ArrowRight' || e.key === 'ArrowUp'
        ? 5
        : e.key === 'ArrowLeft' || e.key === 'ArrowDown'
          ? -5
          : e.key === 'Home'
            ? 5 - staffCount
            : e.key === 'End'
              ? 200 - staffCount
              : 0;
    if (!delta) return;
    e.preventDefault();
    setStaffCount((v) => Math.max(5, Math.min(200, v + delta)));
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-y py-20 lg:py-24"
      style={{ borderColor: 'var(--sc-line)', background: 'var(--sc-surface-2)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="apple-reveal mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2
              className="apple-headline text-3xl font-extrabold sm:text-4xl lg:text-[2.6rem]"
              style={{ color: 'var(--sc-ink)' }}
            >
              Bảng giá tham khảo &amp; Ưu đãi Sinh viên
            </h2>
            <p className="apple-subhead mt-2.5 text-[15px]" style={{ color: 'var(--sc-ink-soft)' }}>
              Chi phí rõ ràng theo quy mô nhân sự, thanh toán các gói cước dễ dàng bằng chuyển khoản VietQR.
            </p>
          </div>

          <div className="ux">
            <div className="u056-sw" role="radiogroup" aria-label="Chu kỳ thanh toán">
              <span ref={knobRef} className="u056-knob" aria-hidden="true" />
              <button
                ref={(el) => { optRefs.current[0] = el; }}
                type="button"
                role="radio"
                aria-checked={!isYearly}
                onClick={() => selectCycle(false)}
              >
                Theo tháng
              </button>
              <button
                ref={(el) => { optRefs.current[1] = el; }}
                type="button"
                role="radio"
                aria-checked={isYearly}
                onClick={() => selectCycle(true)}
              >
                Theo năm
                <span ref={badgeRef} className="u056-badge">
                  -{YEARLY_DISCOUNT_PCT}%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Tilting-bubble staff estimator */}
        <div className="apple-card mb-6 flex flex-col gap-4 rounded-[22px] p-5 sm:flex-row sm:items-center sm:gap-8 sm:px-7">
          <div className="shrink-0 sm:min-w-[180px]">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.06em]"
              style={{ color: 'var(--sc-accent)' }}
            >
              Ước tính nhanh
            </p>
            <p className="mt-0.5 text-sm font-bold tabular-nums" style={{ color: 'var(--sc-ink)' }}>
              Quy mô: {staffCount} nhân sự
            </p>
          </div>

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Chọn số lượng nhân sự"
            aria-valuemin={5}
            aria-valuemax={200}
            aria-valuenow={staffCount}
            onPointerDown={handleTrackDown}
            onPointerMove={(e) => dragging && setFromClientX(e.clientX)}
            onPointerUp={handleTrackUp}
            onPointerCancel={handleTrackUp}
            onKeyDown={handleSliderKey}
            className={`u278-tr flex-1 ${dragging ? 'is-drag' : ''}`}
          >
            <span className="u278-rl" />
            <span className="u278-fl" style={{ width: `${pct}%` }} />
            <span className="u278-tc" style={{ left: `${((8 - 5) / 195) * 100}%` }} />
            <span className="u278-tc" style={{ left: `${((30 - 5) / 195) * 100}%` }} />
            <span className="u278-tc" style={{ left: `${((120 - 5) / 195) * 100}%` }} />
            <span className="u278-th" style={{ left: `${pct}%` }} />
            <span className="u278-bb" style={{ left: `${pct}%`, '--tilt': `${tilt}deg` }}>
              {staffCount} người
            </span>
          </div>

          <div className="shrink-0 text-left sm:min-w-[190px] sm:text-right">
            <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
              Gợi ý: <strong style={{ color: 'var(--sc-ink)' }}>{suggested.name}</strong>
            </p>
            <p className="text-xl font-extrabold tracking-[-0.02em] tabular-nums" style={{ color: 'var(--sc-accent)' }}>
              {estimatedMonthly.toLocaleString('vi-VN')}đ
              <span className="ml-1 text-xs font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
                /tháng
              </span>
            </p>
          </div>
        </div>

        {/* 4 Equal-Height Cards — ONLY 1 Featured Border */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {SAMPLE_PLANS.map((plan) => {
            const finalPrice = getBillingPrice(plan.monthlyPrice, isYearly);
            const isSuggested = suggested.id === plan.id && !plan.highlight;
            return (
              <div
                key={plan.id}
                className="apple-card flex flex-col rounded-[24px] p-5 sm:p-6"
                style={{
                  borderWidth: plan.highlight ? '2px' : '1px',
                  borderColor: plan.highlight ? 'var(--sc-cta)' : 'var(--ap-glass-border)',
                  boxShadow: plan.highlight
                    ? '0 20px 42px -22px rgba(180, 130, 0, 0.36)'
                    : 'var(--ap-shadow-card)',
                }}
              >
                <div className="min-h-[26px]">
                  {plan.badge ? (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{
                        background:
                          plan.tone === 'jade'
                            ? 'var(--sc-jade-soft)'
                            : plan.tone === 'cta'
                              ? 'var(--sc-cta)'
                              : 'var(--sc-ink)',
                        color:
                          plan.tone === 'jade'
                            ? 'var(--sc-jade)'
                            : plan.tone === 'cta'
                              ? 'var(--sc-cta-ink)'
                              : 'var(--sc-canvas)',
                      }}
                    >
                      {plan.id === 'student' && <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />}
                      {plan.badge}
                    </span>
                  ) : isSuggested ? (
                    <span
                      className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{ background: 'var(--sc-surface-2)', color: 'var(--sc-ink-soft)' }}
                    >
                      Đề xuất {staffCount} người
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 text-[17px] font-extrabold tracking-[-0.015em]" style={{ color: 'var(--sc-ink)' }}>
                  {plan.name}
                </h3>
                <p className="mt-1 text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                  {plan.subtitle}
                </p>

                <div className="mt-4 flex items-baseline gap-1 text-[1.65rem] font-extrabold tracking-[-0.03em]" style={{ color: 'var(--sc-ink)' }}>
                  <OdometerPrice value={finalPrice} />
                  <span className="text-xs font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
                    /tháng
                  </span>
                </div>
                <p
                  className="mt-0.5 min-h-[16px] text-xs line-through tabular-nums"
                  style={{ color: 'var(--sc-ink-muted)', opacity: isYearly ? 1 : 0 }}
                >
                  {plan.monthlyPrice.toLocaleString('vi-VN')}đ/tháng
                </p>

                <ul className="mt-4 flex-1 space-y-2.5 border-t pt-4" style={{ borderColor: 'var(--sc-line)' }}>
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed"
                      style={{ color: 'var(--sc-ink-soft)' }}
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--sc-jade)' }}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full text-[13px] font-bold transition-transform hover:-translate-y-0.5 active:scale-95"
                  style={{
                    background: plan.highlight ? 'var(--sc-cta)' : 'var(--sc-surface-2)',
                    color: plan.highlight ? 'var(--sc-cta-ink)' : 'var(--sc-ink)',
                  }}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => setShowLiveApi((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-xs font-bold transition-colors"
            style={{
              borderColor: 'var(--sc-line-strong)',
              background: 'var(--sc-surface)',
              color: 'var(--sc-ink-soft)',
            }}
          >
            <span>{showLiveApi ? 'Ẩn bảng giá chi tiết 10 mốc' : 'Xem bảng giá chi tiết 10 mốc thời hạn'}</span>
            <ChevronDown
              className="h-4 w-4 transition-transform"
              style={{ transform: showLiveApi ? 'rotate(180deg)' : 'rotate(0deg)' }}
              aria-hidden="true"
            />
          </button>
          <p className="mt-2 text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
            Bảng giá trên là mức tham khảo đề xuất, có thể điều chỉnh linh hoạt theo từng thời điểm.
          </p>
        </div>

        {showLiveApi && (
          <LiveApiPricingDrawer
            grouped={grouped}
            sortedTypes={sortedTypes}
            loading={loading}
            error={error}
            retry={retry}
          />
        )}
      </div>
    </section>
  );
}
