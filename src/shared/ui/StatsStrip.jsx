// Lucian UX/UI Prompt #426 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#426
import { useEffect, useRef } from 'react';
import './stats-strip.css';

const DIGITS = '01234567890123456789'.split('');

function buildStatCols(valueStr, rowEl) {
  rowEl.innerHTML = '';
  const cols = [];
  let k = 0;

  valueStr.split('').forEach((ch) => {
    if (/\d/.test(ch)) {
      const col = document.createElement('span');
      col.className = 'u426-col';
      const inner = document.createElement('span');
      inner.style.setProperty('--k', String(k++));
      inner.setAttribute('data-d', ch);
      inner.innerHTML = DIGITS.map((d) => `<b>${d}</b>`).join('');
      col.appendChild(inner);
      rowEl.appendChild(col);
      cols.push(inner);
    } else {
      const sym = document.createElement('i');
      sym.textContent = ch;
      rowEl.appendChild(sym);
    }
  });
  return cols;
}

function rollCols(cols, fromVal, root) {
  cols.forEach((c) => {
    const d = Number(c.getAttribute('data-d'));
    c.style.transition = 'none';
    c.style.setProperty('--d', String(fromVal === null ? d : fromVal));
  });
  void root.offsetWidth;
  cols.forEach((c) => {
    c.style.transition = '';
    c.style.setProperty('--d', String(Number(c.getAttribute('data-d')) + 10));
  });
}

/**
 * Responsive odometer stats strip displaying verifiable Staff SaaS architecture facts.
 */
export function StatsStrip({ packageGroupCount = 6 }) {
  const rootRef = useRef(null);
  const items = [
    { value: '4', label: 'Ứng dụng kết nối đồng bộ' },
    { value: `${packageGroupCount}`, label: 'Nhóm gói linh hoạt' },
    { value: '3', label: 'Lớp xác thực chấm công' },
    { value: '0đ', label: 'Chi phí mua máy chấm công' },
  ];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const cells = Array.from(root.querySelectorAll('.u426-c'));
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const allCols = cells.map((li) => {
      const v = li.getAttribute('data-v') || '0';
      const nEl = li.querySelector('.u426-n');
      return buildStatCols(v, nEl);
    });

    let shown = false;
    const reveal = () => {
      if (shown) return;
      shown = true;
      if (rm) {
        allCols.forEach((cols) =>
          cols.forEach((c) => c.style.setProperty('--d', String(Number(c.getAttribute('data-d')) + 10)))
        );
        return;
      }
      allCols.forEach((cols) => rollCols(cols, 0, root));
    };

    const cleanups = [];
    cells.forEach((li, i) => {
      let lastRoll = 0;
      const onEnter = () => {
        if (!shown || rm || Date.now() - lastRoll < 900) return;
        lastRoll = Date.now();
        rollCols(allCols[i], null, root);
      };
      li.addEventListener('pointerenter', onEnter);
      cleanups.push(() => li.removeEventListener('pointerenter', onEnter));
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(root);

    return () => {
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [packageGroupCount]);

  return (
    <div ref={rootRef} className="ux u426 mb-8">
      <ul className="u426-cd">
        {items.map((item) => (
          <li
            key={item.label}
            className="u426-c"
            data-v={item.value}
            aria-label={`${item.value} ${item.label}`}
          >
            <span className="u426-n" aria-hidden="true" />
            <small>{item.label}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
