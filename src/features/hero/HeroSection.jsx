import { ArrowUpRight } from 'lucide-react';
import { HeroOpsCard } from './HeroOpsCard.jsx';
import { MagneticButton } from '../../shared/ui/MagneticButton.jsx';
import { DayNightSwitch } from '../../shared/theme/DayNightSwitch.jsx';
import { SITE_CONFIG } from '../../shared/config/siteConfig.js';

/**
 * Clean Apple-inspired Hero section paired with the lightweight operations overview card.
 */
export function HeroSection({ isDark, onToggleTheme }) {
  return (
    <section
      id="top"
      className="apple-aurora relative overflow-x-clip pb-14 pt-24 sm:pb-20 sm:pt-32 lg:min-h-[86vh] lg:pt-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <div
            className="apple-pill mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            style={{ color: 'var(--sc-ink-soft)' }}
          >
            <span className="h-2 w-2 rounded-full bg-[#34c759]" aria-hidden="true" />
            Phần mềm quản lý quán cafe &amp; nhà hàng
          </div>

          <h1
            className="apple-headline text-[2.1rem] font-extrabold sm:text-5xl lg:text-[3.5rem]"
            style={{ color: 'var(--sc-ink)' }}
          >
            Quản lý quán gọn gàng,{' '}
            <span style={{ color: 'var(--sc-accent)' }}>tự động mọi khâu</span>{' '}
            trên điện thoại.
          </h1>

          <p
            className="apple-subhead mt-4 max-w-[50ch] text-[15px] sm:mt-6 sm:text-[17px]"
            style={{ color: 'var(--sc-ink-soft)' }}
          >
            Chấm công bằng khuôn mặt và vị trí GPS, xếp ca làm việc, tính lương
            cuối tháng, gọi món qua mã QR tại bàn và gửi hóa đơn thẳng về email
            khách hàng. Mở dùng ngay trên trình duyệt, không cần lắp đặt máy móc.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <MagneticButton href="#workflow" label="Xem cách hoạt động" />
            <a
              href={SITE_CONFIG.adminUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[54px] items-center gap-1.5 rounded-full border px-5 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-95 sm:h-[58px] sm:px-6"
              style={{
                borderColor: 'var(--sc-line-strong)',
                background: 'var(--sc-surface)',
                color: 'var(--sc-ink)',
                boxShadow: 'var(--sc-shadow-sm)',
              }}
            >
              Mở trang quản lý
              <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--sc-accent)' }} aria-hidden="true" />
            </a>
          </div>

          <div className="apple-card mt-6 inline-flex flex-wrap items-center gap-3.5 rounded-[20px] p-2.5 pr-4 sm:mt-8">
            <DayNightSwitch isDark={isDark} onToggle={onToggleTheme} />
            <div className="text-left">
              <p className="text-xs font-bold" style={{ color: 'var(--sc-ink)' }}>
                {isDark ? 'Giao diện Ca Tối' : 'Giao diện Ca Sáng'}
              </p>
              <p className="text-[11px]" style={{ color: 'var(--sc-ink-muted)' }}>
                Gạt để chuyển đổi sáng hoặc tối toàn trang
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <HeroOpsCard />
        </div>
      </div>
    </section>
  );
}
