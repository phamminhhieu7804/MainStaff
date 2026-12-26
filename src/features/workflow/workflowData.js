/**
 * Four simple, customer-readable operational steps.
 */
export const WORKFLOW_STEPS = [
  {
    id: 'qr-order',
    tabLabel: '01 · Gọi món QR',
    shortTitle: 'Khách quét mã tại bàn để chọn món',
    description:
      'Mỗi bàn có một mã QR riêng. Khách mở thực đơn ngay trên điện thoại, xem hình món và gửi đơn thẳng về quầy mà không cần chờ nhân viên ghi tay.',
    endpoint: 'Thực đơn điện tử tại bàn',
    latency: 'Cập nhật tức thì',
    metrics: [
      { label: 'Bàn đang mở', value: 'Bàn 08' },
      { label: 'Trạng thái', value: 'Đã nhận đơn' },
    ],
    progressPct: 25,
  },
  {
    id: 'staff-shift',
    tabLabel: '02 · Chấm công',
    shortTitle: 'Chấm công khuôn mặt & vị trí GPS',
    description:
      'Nhân viên điểm danh ngay trên điện thoại bằng vị trí tại quán, ảnh xác thực hoặc nhận diện khuôn mặt. Giờ làm, đi trễ và tăng ca được ghi nhận tự động.',
    endpoint: 'Xác thực ngay trên điện thoại',
    latency: 'Đúng vị trí tại quán',
    metrics: [
      { label: 'Nhân viên trực', value: 'Minh Anh' },
      { label: 'Giờ vào ca', value: '07:02 sáng' },
    ],
    progressPct: 50,
  },
  {
    id: 'package-payment',
    tabLabel: '03 · Gói cước',
    shortTitle: 'Thanh toán các gói cước dễ dàng',
    description:
      'Chủ quán chọn gói phù hợp với quy mô cửa hàng, quét mã chuyển khoản VietQR ngay trong trang quản lý. Hệ thống tự xác nhận và kích hoạt gói nhanh chóng, không phải chờ xử lý thủ công.',
    endpoint: 'Quét mã VietQR tiện lợi',
    latency: 'Kích hoạt tự động',
    metrics: [
      { label: 'Hình thức', value: 'Chuyển khoản QR' },
      { label: 'Xác nhận gói', value: 'Tự động' },
    ],
    progressPct: 75,
  },
  {
    id: 'einvoice-mail',
    tabLabel: '04 · Hóa đơn',
    shortTitle: 'Gửi hóa đơn điện tử thẳng về email',
    description:
      'Sau khi thanh toán xong, hệ thống tự tạo biên lai rõ ràng và gửi vào hộp thư Gmail của khách hàng bằng địa chỉ email riêng của quán.',
    endpoint: 'Hóa đơn điện tử gọn gàng',
    latency: 'Đã gửi qua email',
    metrics: [
      { label: 'Định dạng', value: 'Phiếu điện tử' },
      { label: 'Nơi nhận', value: 'Hộp thư khách' },
    ],
    progressPct: 100,
  },
];

export const RECEIPT_ITEMS = [
  { name: 'Bạc xỉu đá xay', qty: 1, price: 45000, stage: 0 },
  { name: 'Cold Brew cam sả', qty: 1, price: 52000, stage: 0 },
  { name: 'Croissant bơ Pháp', qty: 1, price: 28000, stage: 1 },
];
