// Lucian UX/UI Prompt #039 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#039
import { useEffect, useRef, useState } from 'react';
import { formatDurationLabel, formatPackagePrice } from './pricingUtils.js';
import './pricing-tabs.css';

/**
 * Balanced 5x2 grid showing live pricing records across all 10 subscription durations.
 */
export function LiveApiPricingDrawer({ grouped, sortedTypes, loading, error, retry }) {
  const [selectedType, setSelectedType] = useState('');
  const pillRef = useRef(null);
  const tabRefs = useRef({});
  const activeType = sortedTypes.includes(selectedType) ? selectedType : sortedTypes[0] || '';
  const pkgs = activeType ? grouped[activeType] || [] : [];

  useEffect(() => {
    const btn = tabRefs.current[activeType];
    const pill = pillRef.current;
    if (!btn || !pill) return;
    pill.style.setProperty('--x', `${btn.offsetLeft}px`);
    pill.style.setProperty('--w', `${btn.offsetWidth}px`);
  }, [activeType, sortedTypes]);

  if (loading) {
    return (
      <p className="py-8 text-center text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
        Đang tải bảng giá chi tiết...
      </p>
    );
  }

  if (error) {
    return (
      <div className="py-6 text-center">
        <p className="text-sm font-medium" style={{ color: 'var(--sc-danger)' }}>{error}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-3 min-h-[44px] rounded-full px-5 text-xs font-bold"
          style={{ background: 'var(--sc-cta)', color: 'var(--sc-cta-ink)' }}
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="apple-card ux mt-6 rounded-[24px] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="u039-tabs" role="tablist" aria-label="Nhóm gói dịch vụ">
          <span ref={pillRef} className="u039-pill" aria-hidden="true" />
          {sortedTypes.map((type) => (
            <button
              key={type}
              ref={(node) => {
                tabRefs.current[type] = node;
              }}
              type="button"
              role="tab"
              className="u039-tab"
              aria-selected={type === activeType}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <p className="text-xs font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
          Bảng giá chi tiết 10 mốc thời hạn
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 tabular-nums">
        {pkgs.map((pkg) => {
          const info = formatPackagePrice(pkg);
          return (
            <div
              key={pkg.id}
              className="rounded-2xl p-3.5 text-center"
              style={{ background: 'var(--sc-canvas)' }}
            >
              <p className="text-xs font-semibold" style={{ color: 'var(--sc-ink-soft)' }}>
                {formatDurationLabel(pkg)}
              </p>
              <p
                className="mt-1 text-[15px] font-extrabold tracking-[-0.02em]"
                style={{ color: 'var(--sc-accent)' }}
              >
                {info.label}
              </p>
              {info.discount > 0 && (
                <p className="mt-0.5 text-[11px] font-bold" style={{ color: 'var(--sc-jade)' }}>
                  -{info.discount}%
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
