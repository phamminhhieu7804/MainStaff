import { CheckCircle2, MailCheck, QrCode } from 'lucide-react';

const BAR_HEIGHTS = [28, 44, 36, 68, 92, 78, 54, 62];

/**
 * Lightweight Apple-style operations overview board replacing the removed 3D scene.
 */
export function HeroOpsCard() {
  return (
    <div
      className="apple-card flex flex-col gap-3.5 rounded-[28px] p-5 sm:p-6"
      aria-label="Minh họa tổng quan ca sáng trong quán"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p
            className="text-[11px] font-bold uppercase tracking-[0.06em]"
            style={{ color: 'var(--sc-ink-muted)' }}
          >
            Tổng quan ca sáng
          </p>
          <p
            className="mt-0.5 text-lg font-extrabold tracking-[-0.02em]"
            style={{ color: 'var(--sc-ink)' }}
          >
            Hoạt động trong quán
          </p>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
          style={{ background: 'var(--sc-jade-soft)', color: 'var(--sc-jade)' }}
        >
          <span className="h-2 w-2 rounded-full bg-[#34c759]" aria-hidden="true" />
          Đang mở ca
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 tabular-nums">
        <div className="rounded-[18px] p-3.5" style={{ background: 'var(--sc-canvas)' }}>
          <p className="text-[11px] font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
            Nhân sự đúng vị trí
          </p>
          <p className="mt-1 text-2xl font-extrabold tracking-[-0.03em] sm:text-[1.75rem]" style={{ color: 'var(--sc-ink)' }}>
            12
            <span className="ml-1 text-xs font-semibold" style={{ color: 'var(--sc-ink-muted)' }}>
              / 12 người
            </span>
          </p>
        </div>
        <div className="rounded-[18px] p-3.5" style={{ background: 'var(--sc-canvas)' }}>
          <p className="text-[11px] font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
            Đơn gọi qua mã QR
          </p>
          <p className="mt-1 text-2xl font-extrabold tracking-[-0.03em] sm:text-[1.75rem]" style={{ color: 'var(--sc-ink)' }}>
            84
            <span className="ml-1 text-xs font-bold" style={{ color: 'var(--sc-accent)' }}>
              đơn
            </span>
          </p>
        </div>
      </div>

      <div
        className="flex h-[64px] items-end gap-2 rounded-[16px] px-3 pb-2 pt-3"
        style={{ background: 'var(--sc-canvas)' }}
        aria-hidden="true"
      >
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-[6px] rounded-b-[2px]"
            style={{
              height: `${h}%`,
              background: i === 4 || i === 5 ? 'var(--sc-cta)' : 'var(--sc-line-strong)',
            }}
          />
        ))}
      </div>

      <div className="grid gap-2">
        <div
          className="flex items-center justify-between gap-2 rounded-[14px] px-3.5 py-2.5"
          style={{ background: 'var(--sc-canvas)' }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]"
              style={{ background: 'var(--sc-surface)', color: 'var(--sc-ink)', boxShadow: 'var(--ap-shadow-card)' }}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-bold" style={{ color: 'var(--sc-ink)' }}>
                Chấm công khuôn mặt &amp; GPS
              </p>
              <p className="truncate text-[11px]" style={{ color: 'var(--sc-ink-muted)' }}>
                Minh Anh · Vào ca 07:02 đúng vị trí quán
              </p>
            </div>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
            style={{ background: 'var(--sc-jade-soft)', color: 'var(--sc-jade)' }}
          >
            Hợp lệ
          </span>
        </div>

        <div
          className="flex items-center justify-between gap-2 rounded-[14px] px-3.5 py-2.5"
          style={{ background: 'var(--sc-canvas)' }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]"
              style={{ background: 'var(--sc-surface)', color: 'var(--sc-ink)', boxShadow: 'var(--ap-shadow-card)' }}
            >
              <MailCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-bold" style={{ color: 'var(--sc-ink)' }}>
                Hóa đơn điện tử gửi email
              </p>
              <p className="truncate text-[11px] tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                Phiếu #HD-0804 · Bàn 08 · 125.000đ
              </p>
            </div>
          </div>
          <span
            className="shrink-0 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold"
            style={{ borderColor: 'var(--sc-line-strong)', background: 'var(--sc-surface)', color: 'var(--sc-ink-soft)' }}
          >
            Đã gửi
          </span>
        </div>

        <div
          className="flex items-center justify-between gap-2 rounded-[14px] px-3.5 py-2.5"
          style={{ background: 'var(--sc-canvas)' }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]"
              style={{ background: 'var(--sc-surface)', color: 'var(--sc-ink)', boxShadow: 'var(--ap-shadow-card)' }}
            >
              <QrCode className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-bold" style={{ color: 'var(--sc-ink)' }}>
                Thanh toán các gói cước dễ dàng
              </p>
              <p className="truncate text-[11px]" style={{ color: 'var(--sc-ink-muted)' }}>
                Quét mã VietQR · Kích hoạt tự động
              </p>
            </div>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
            style={{ background: 'var(--sc-accent-soft)', color: 'var(--sc-accent)' }}
          >
            Sẵn sàng
          </span>
        </div>
      </div>
    </div>
  );
}
