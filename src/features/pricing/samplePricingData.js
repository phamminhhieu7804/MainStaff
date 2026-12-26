/**
 * Easy-to-read sample pricing tiers including the Student/Startup plan.
 */
export const SAMPLE_PLANS = [
  {
    id: 'student',
    name: 'Học sinh / Sinh viên',
    subtitle: 'Dưới 8 nhân sự · Quán nhỏ & dự án khởi nghiệp',
    badge: 'Ưu đãi SV',
    monthlyPrice: 29000,
    recommendedUpTo: 8,
    features: [
      'Chấm công vị trí GPS & chụp ảnh xác nhận',
      'Theo dõi ai đang làm việc theo thời gian thực',
      'Gửi hóa đơn điện tử qua email của quán',
      'Áp dụng khi xác thực thẻ sinh viên hoặc email trường',
    ],
    cta: 'Đăng ký gói Sinh viên',
    highlight: false,
    tone: 'jade',
  },
  {
    id: 'starter',
    name: 'Cơ bản (Starter)',
    subtitle: 'Dưới 30 nhân sự · Gọn nhẹ, tiết kiệm',
    badge: null,
    monthlyPrice: 49000,
    recommendedUpTo: 30,
    features: [
      'Chấm công GPS trong bán kính quán cài đặt',
      'Duyệt ảnh chấm công & xem trạng thái ca trực',
      'Quản lý hồ sơ nhân viên, đăng nhập bằng mã PIN',
      'Gửi hóa đơn điện tử thẳng về email khách',
    ],
    cta: 'Liên hệ triển khai',
    highlight: false,
    tone: 'neutral',
  },
  {
    id: 'business',
    name: 'Phổ biến (Business)',
    subtitle: '30 – 120 nhân sự · Chấm công & Tính lương',
    badge: 'Phổ biến nhất',
    monthlyPrice: 149000,
    recommendedUpTo: 120,
    features: [
      'Đủ tính năng gói Cơ bản kèm chat & duyệt đơn nghỉ/ứng tiền',
      'Chấm công nhận diện khuôn mặt AI ngay trên điện thoại',
      'Xếp ca linh hoạt, hỗ trợ ca qua đêm và hệ số ngày lễ',
      'Tự tính lương, phạt trễ, tăng ca và khóa bảng lương an toàn',
    ],
    cta: 'Xem tư vấn gói này',
    highlight: true,
    tone: 'cta',
  },
  {
    id: 'enterprise',
    name: 'Toàn diện (Pro)',
    subtitle: 'Không giới hạn ca · Mở khóa đầy đủ tính năng',
    badge: 'Trọn gói',
    monthlyPrice: 299000,
    recommendedUpTo: 500,
    features: [
      'Toàn bộ tính năng chấm công khuôn mặt, ca làm & bảng lương',
      'Quản lý bàn, thực đơn và gọi món qua mã QR tại bàn',
      'Thanh toán các gói cước dễ dàng bằng mã VietQR',
      'Báo cáo chuyên sâu & sao lưu dữ liệu riêng của quán',
    ],
    cta: 'Liên hệ gói Pro',
    highlight: false,
    tone: 'navy',
  },
];

export const YEARLY_DISCOUNT_PCT = 20;

export function getEstimatedPlan(staffCount) {
  if (staffCount <= 8) return SAMPLE_PLANS[0];
  if (staffCount <= 30) return SAMPLE_PLANS[1];
  if (staffCount <= 120) return SAMPLE_PLANS[2];
  return SAMPLE_PLANS[3];
}

export function getBillingPrice(monthlyPrice, isYearly) {
  if (!isYearly) return monthlyPrice;
  return Math.round(monthlyPrice * (1 - YEARLY_DISCOUNT_PCT / 100));
}
