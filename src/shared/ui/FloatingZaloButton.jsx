import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.js';

/**
 * Compact circular Hotline / Zalo bubble by default so content is never obscured.
 */
export function FloatingZaloButton() {
  const [expanded, setExpanded] = useState(false);

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-label="Mở Hotline / Zalo tư vấn"
        title="Hotline / Zalo tư vấn"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-transform hover:scale-105 active:scale-95"
        style={{
          background: '#0068FF',
          marginBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span
          className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#34c759]"
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-5 right-5 z-40 inline-flex items-center rounded-full p-1 text-white shadow-xl"
      style={{
        background: '#0068FF',
        marginBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <a
        href={SITE_CONFIG.hotlineHref}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full pl-4 pr-2 text-sm font-bold"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{SITE_CONFIG.hotlineDisplay}</span>
      </a>
      <button
        type="button"
        onClick={() => setExpanded(false)}
        aria-label="Thu gọn nút Zalo"
        title="Thu gọn"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
