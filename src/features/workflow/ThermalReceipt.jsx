import { CheckCircle2, MailCheck } from 'lucide-react';
import { RECEIPT_ITEMS } from './workflowData.js';

/**
 * Clean thermal receipt preview illustrating automatic order and email billing.
 */
export function ThermalReceipt({ stepIndex, progress }) {
  const total = RECEIPT_ITEMS.reduce((sum, item) => sum + item.price * item.qty, 0);
  const revealFactor = Math.min(1, Math.max(0.28, progress));
  const showPaidStamp = stepIndex >= 2;
  const showEmailBadge = stepIndex >= 3;

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div
        className="relative z-10 mx-auto -mb-2 h-3.5 w-[104%] -ml-[2%] rounded-full border"
        style={{
          background: 'var(--sc-surface-3)',
          borderColor: 'var(--sc-line-strong)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.18)',
        }}
        aria-hidden="true"
      />

      <div
        className="relative overflow-hidden shadow-2xl transition-transform duration-500"
        style={{
          background: 'var(--sc-receipt-bg)',
          color: 'var(--sc-receipt-ink)',
          transformOrigin: 'top center',
          transform: `translateY(${(1 - revealFactor) * -8}px)`,
          borderRadius: '0 0 4px 4px',
        }}
      >
        <div className="p-6 font-mono-tech text-[12.5px]">
          <div className="text-center">
            <p className="font-sans text-base font-extrabold uppercase tracking-wider">
              MẪU HÓA ĐƠN QUÁN
            </p>
            <p className="mt-1 font-sans text-[11px] opacity-70">
              Phiếu thanh toán điện tử · Staff SaaS
            </p>
          </div>

          <div className="my-4 border-t border-dashed border-[#1d1c21]/25" />

          <div className="space-y-1.5 text-[11.5px]">
            <div className="flex justify-between">
              <span className="opacity-65">Số phiếu:</span>
              <span className="font-bold">#HD-0804</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-65">Bàn:</span>
              <span className="font-bold">Bàn 08</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-65">Thu ngân:</span>
              <span className="font-bold">
                {stepIndex >= 1 ? 'Minh Anh · Đúng vị trí' : 'Đang chờ nhận ca'}
              </span>
            </div>
          </div>

          <div className="my-4 border-t border-dashed border-[#1d1c21]/25" />

          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-[#1d1c21]/20 font-sans text-[10.5px] uppercase opacity-70">
                <th className="pb-2 text-left">Tên món</th>
                <th className="pb-2 text-center">SL</th>
                <th className="pb-2 text-right">Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {RECEIPT_ITEMS.map((item) => {
                const visible = stepIndex >= item.stage;
                return (
                  <tr
                    key={item.name}
                    className="transition-all duration-300"
                    style={{
                      opacity: visible ? 1 : 0.22,
                      transform: visible ? 'translateY(0)' : 'translateY(6px)',
                    }}
                  >
                    <td className="py-2 pr-2 font-sans font-medium">{item.name}</td>
                    <td className="py-2 text-center">{item.qty}</td>
                    <td className="py-2 text-right font-semibold">
                      {(item.price * item.qty).toLocaleString('vi-VN')}đ
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="my-4 border-t border-dashed border-[#1d1c21]/25" />

          <div className="flex items-baseline justify-between font-sans text-base font-extrabold">
            <span>TỔNG CỘNG</span>
            <span>{total.toLocaleString('vi-VN')} đ</span>
          </div>

          <div className="mt-5 flex min-h-[44px] flex-wrap items-center justify-center gap-2 font-sans">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide transition-all duration-500"
              style={{
                background: showPaidStamp ? 'var(--sc-jade-soft)' : 'rgba(29,28,33,0.08)',
                color: showPaidStamp ? 'var(--sc-jade)' : 'rgba(29,28,33,0.52)',
                transform: showPaidStamp ? 'scale(1)' : 'scale(0.95)',
              }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {showPaidStamp ? 'Đã xác nhận thanh toán' : 'Chờ thanh toán'}
            </span>

            {showEmailBadge && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
                style={{ background: '#ffc929', color: '#1d1c21' }}
              >
                <MailCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Đã gửi email khách
              </span>
            )}
          </div>

          <p className="mt-4 text-center font-sans text-[11px] italic opacity-65">
            Cảm ơn quý khách &amp; Hẹn gặp lại!
          </p>
        </div>

        <div className="receipt-scallop w-full" aria-hidden="true" />
      </div>
    </div>
  );
}
