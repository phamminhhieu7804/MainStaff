import { Coffee } from 'lucide-react';
import { SITE_CONFIG } from './config/siteConfig.js';

/**
 * Clean footer with founder portrait (/images/founder.jpg) and 44px touch targets.
 */
export function Footer() {
  return (
    <footer
      className="border-t pt-10 sm:pb-12 sm:pr-20"
      style={{
        borderColor: 'var(--sc-line)',
        background: 'var(--sc-surface)',
        paddingBottom: 'max(5.5rem, env(safe-area-inset-bottom))',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div
            className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border p-0.5"
            style={{ borderColor: 'var(--sc-line-strong)', background: 'var(--sc-canvas)' }}
          >
            <img
              src="/images/founder.jpg"
              alt="HieuPham, người sáng lập Staff SaaS"
              width="56"
              height="56"
              className="h-full w-full rounded-[14px] object-cover object-top"
            />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2 font-extrabold" style={{ color: 'var(--sc-ink)' }}>
              <span
                className="flex h-6 w-6 items-center justify-center rounded-lg"
                style={{ background: 'var(--sc-ink)', color: 'var(--sc-canvas)' }}
              >
                <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm">Staff.SaaS</span>
            </div>
            <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--sc-ink)' }}>
              Phát triển bởi HieuPham
            </p>
            <p className="text-[11px]" style={{ color: 'var(--sc-ink-muted)' }}>
              Founder &amp; Lead Developer · &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>

        <nav
          aria-label="Liên kết chân trang"
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold"
          style={{ color: 'var(--sc-ink-soft)' }}
        >
          <a href="#workflow" className="inline-flex min-h-[44px] items-center px-2.5 hover:opacity-75">
            Cách hoạt động
          </a>
          <a href={SITE_CONFIG.adminUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center px-2.5 hover:opacity-75">
            Trang quản lý
          </a>
          <a href={SITE_CONFIG.staffAppUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center px-2.5 hover:opacity-75">
            Ứng dụng nhân viên
          </a>
          <a href="#pricing" className="inline-flex min-h-[44px] items-center px-2.5 hover:opacity-75">
            Bảng giá
          </a>
          <a href="#contact" className="inline-flex min-h-[44px] items-center px-2.5 hover:opacity-75">
            Liên hệ
          </a>
        </nav>
      </div>
    </footer>
  );
}
