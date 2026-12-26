// Lucian UX/UI Prompt #044 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#044
import { useState } from 'react';
import './faq-accordion.css';

const FAQ_ITEMS = [
  {
    q: 'Phần mềm có hạn chế được việc chấm công hộ không?',
    a: 'Có. Nhân viên phải đứng đúng bán kính GPS quanh quán (20m đến 50m), có thể bật bắt buộc chụp ảnh xác nhận và quét nhận diện khuôn mặt ở gói Phổ biến trở lên để quản lý kiểm soát rõ ràng.',
  },
  {
    q: 'Quán đang dùng máy chấm công vân tay cũ có chuyển sang được không?',
    a: 'Hiện tại phần mềm chạy hoàn toàn trên điện thoại và máy tính qua trình duyệt, chưa kết nối trực tiếp với máy vân tay cũ. Nếu bạn cần hỗ trợ chuyển dữ liệu nhân sự, hãy để lại thông tin ở mục Liên hệ.',
  },
  {
    q: 'Số lượng nhân viên thay đổi theo mùa thì tính chi phí thế nào?',
    a: 'Bạn chỉ cần chọn gói phù hợp với số nhân sự hiện tại theo từng tháng (Sinh viên dưới 8 người, Cơ bản dưới 30, Phổ biến dưới 120, Toàn diện không giới hạn ca). Việc nâng cấp và thanh toán rất dễ dàng ngay trong trang quản lý.',
  },
  {
    q: 'Dữ liệu chấm công và bảng lương của quán có được bảo mật không?',
    a: 'Dữ liệu của mỗi cửa hàng được lưu tách biệt và an toàn trên đám mây. Khi chốt lương cuối tháng, bảng lương được khóa lại để tránh chỉnh sửa nhầm và luôn có lịch sử theo dõi thao tác.',
  },
  {
    q: 'Giá thuê đã bao gồm hướng dẫn cài đặt và hỗ trợ chưa?',
    a: 'Có. Bạn được hướng dẫn chi tiết cách tạo quán, thiết lập vị trí GPS, xếp ca làm việc, thêm ứng dụng ra màn hình chính điện thoại và hỗ trợ qua Zalo trong suốt quá trình sử dụng.',
  },
];

/**
 * Smooth keyboard-accessible FAQ accordion written in plain Vietnamese.
 */
export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const handleKeyDown = (e, idx) => {
    const len = FAQ_ITEMS.length;
    const next =
      e.key === 'ArrowDown'
        ? (idx + 1) % len
        : e.key === 'ArrowUp'
          ? (idx - 1 + len) % len
          : null;
    if (next === null) return;
    e.preventDefault();
    document.getElementById(`faq-btn-${next}`)?.focus();
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t py-20 lg:py-24"
      style={{ borderColor: 'var(--sc-line)', background: 'var(--sc-surface-2)' }}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="apple-reveal mb-10 text-center">
          <h2
            className="apple-headline text-3xl font-extrabold sm:text-4xl lg:text-[2.6rem]"
            style={{ color: 'var(--sc-ink)' }}
          >
            Câu hỏi thường gặp
          </h2>
          <p className="apple-subhead mt-3 text-[15px]" style={{ color: 'var(--sc-ink-soft)' }}>
            Những điều chủ quán thường hỏi trước khi chọn gói và đưa vào sử dụng.
          </p>
        </div>

        <div className="ux u044-list">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={item.q} className={`u044-it ${isOpen ? 'open' : ''}`}>
                <button
                  id={`faq-btn-${i}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className="u044-q"
                >
                  <span className="u044-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="u044-t">{item.q}</span>
                  <span className="u044-pm" aria-hidden="true" />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="u044-body"
                >
                  <div>
                    <div className="u044-a">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
