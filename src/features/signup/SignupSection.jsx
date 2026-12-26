// Lucian UX/UI Prompt #025 & #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#025
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { SITE_CONFIG } from '../../shared/config/siteConfig.js';
import './signup-notched.css';

const SIZES = ['<20', '20–50', '50–200', '>200'];

/**
 * Minimal 4-field consultation form with 16px iOS-safe notched inputs and confirmation toast.
 */
export function SignupSection() {
  const [form, setForm] = useState({ name: '', phone: '', company: '', size: '<20' });
  const [submitted, setSubmitted] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!toastOpen) return undefined;
    const t = setTimeout(() => setToastOpen(false), 4200);
    return () => clearTimeout(t);
  }, [toastOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Vui lòng nhập Họ tên và Số điện thoại / Zalo để được hỗ trợ.');
      return;
    }
    setError('');
    setSubmitted(true);
    setToastOpen(true);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-4xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      {toastOpen && (
        <div role="status" className="u435-toast">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
            style={{ background: 'var(--sc-jade-soft)', color: 'var(--sc-jade)' }}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold" style={{ color: 'var(--sc-ink)' }}>
              Đã ghi nhận yêu cầu tư vấn
            </p>
            <p className="truncate text-[11px]" style={{ color: 'var(--sc-ink-muted)' }}>
              Chúng tôi sẽ liên hệ qua Zalo sớm nhất
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToastOpen(false)}
            aria-label="Đóng thông báo"
            className="flex h-8 w-8 items-center justify-center rounded-full opacity-60 hover:opacity-100"
            style={{ color: 'var(--sc-ink)' }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="u435-pb" aria-hidden="true" />
        </div>
      )}

      <div className="apple-card apple-reveal rounded-[28px] p-6 sm:p-10">
        <div className="mx-auto max-w-xl text-center">
          <h2
            className="apple-headline text-2xl font-extrabold sm:text-3xl"
            style={{ color: 'var(--sc-ink)' }}
          >
            Đặt lịch giới thiệu &amp; tư vấn triển khai
          </h2>
          <p className="mt-2.5 text-sm" style={{ color: 'var(--sc-ink-soft)' }}>
            Chỉ cần 4 thông tin ngắn gọn để tư vấn đúng gói phù hợp với cửa hàng của bạn.
          </p>
        </div>

        {submitted ? (
          <div
            className="mx-auto mt-8 max-w-md rounded-2xl border p-6 text-center"
            style={{ borderColor: 'var(--sc-line-strong)', background: 'var(--sc-canvas)' }}
          >
            <CheckCircle2
              className="mx-auto h-10 w-10"
              style={{ color: 'var(--sc-jade)' }}
              aria-hidden="true"
            />
            <p className="mt-3 text-base font-bold" style={{ color: 'var(--sc-ink)' }}>
              Đã ghi nhận yêu cầu tư vấn
            </p>
            <p className="mt-1 text-sm tabular-nums" style={{ color: 'var(--sc-ink-soft)' }}>
              Cảm ơn <strong>{form.name}</strong> ({form.phone}, quy mô {form.size} nhân sự).
              Bạn có thể truy cập trực tiếp trang quản lý bên dưới.
            </p>
            <a
              href={SITE_CONFIG.adminUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-sm font-bold"
              style={{ background: 'var(--sc-cta)', color: 'var(--sc-cta-ink)' }}
            >
              Mở AdminStaff
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="ux mx-auto mt-8 max-w-2xl space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="u025-f">
                <input
                  id="lead-name"
                  type="text"
                  required
                  placeholder=" "
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="u025-in"
                />
                <label htmlFor="lead-name" className="u025-lab">
                  Họ và tên *
                </label>
              </div>
              <div className="u025-f">
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  placeholder=" "
                  value={form.phone}
                  onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                  className="u025-in"
                />
                <label htmlFor="lead-phone" className="u025-lab">
                  Số điện thoại / Zalo *
                </label>
              </div>
            </div>

            <div className="u025-f">
              <input
                id="lead-company"
                type="text"
                placeholder=" "
                value={form.company}
                onChange={(e) => setForm((s) => ({ ...s, company: e.target.value }))}
                className="u025-in"
              />
              <label htmlFor="lead-company" className="u025-lab">
                Tên quán / công ty (tùy chọn)
              </label>
            </div>

            <div>
              <span
                className="mb-2 block text-xs font-bold"
                style={{ color: 'var(--sc-ink-soft)' }}
              >
                Quy mô nhân sự
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 tabular-nums">
                {SIZES.map((size) => {
                  const active = form.size === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setForm((s) => ({ ...s, size }))}
                      aria-pressed={active}
                      className="min-h-[44px] rounded-xl text-sm font-bold transition-colors"
                      style={{
                        background: active ? 'var(--sc-ink)' : 'var(--sc-surface-2)',
                        color: active ? 'var(--sc-canvas)' : 'var(--sc-ink)',
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold" style={{ color: 'var(--sc-danger)' }} role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full text-sm font-extrabold transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:text-[15px]"
              style={{ background: 'var(--sc-cta)', color: 'var(--sc-cta-ink)' }}
            >
              Gửi yêu cầu tư vấn
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-center text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
              Chúng tôi sẽ liên hệ qua số điện thoại hoặc Zalo bạn để lại để tư vấn gói phù hợp.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
