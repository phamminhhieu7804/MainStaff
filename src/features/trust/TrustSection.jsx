import { ShieldCheck } from 'lucide-react';
import { StatsStrip } from '../../shared/ui/StatsStrip.jsx';

/**
 * Simple, transparent summary strip with easy-to-read facts.
 */
export function TrustSection({ packageGroupCount = 6 }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="apple-reveal mx-auto mb-10 max-w-2xl text-center">
        <h2
          className="apple-headline text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          style={{ color: 'var(--sc-ink)' }}
        >
          Xây dựng rõ ràng, dễ hiểu và đáng tin cậy
        </h2>
        <p className="apple-subhead mt-3 text-base" style={{ color: 'var(--sc-ink-soft)' }}>
          Các con số phản ánh đúng những gì hệ thống đang có để bạn yên tâm khi sử dụng.
        </p>
      </div>

      <StatsStrip packageGroupCount={packageGroupCount} />

      <div
        className="mx-auto max-w-4xl rounded-2xl border p-6 sm:p-8"
        style={{ borderColor: 'var(--sc-line-strong)', background: 'var(--sc-surface-2)' }}
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ background: 'var(--sc-accent-soft)', color: 'var(--sc-accent)' }}
          >
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-extrabold" style={{ color: 'var(--sc-ink)' }}>
              Cam kết thông tin trung thực
            </h3>
            <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--sc-ink-soft)' }}>
              Chúng tôi không dùng số liệu ảo hay đánh giá giả. Mọi tính năng và mức giá trên trang đều mô tả đúng trải nghiệm thực tế của phần mềm khi bạn đưa vào vận hành tại quán.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
