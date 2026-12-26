import {
  BarChart3,
  Download,
  Globe,
  Mail,
  Users,
  Zap,
} from 'lucide-react';

export const FEATURES_LIST = [
  {
    id: 'hr-gps',
    icon: Users,
    title: 'Chấm công khuôn mặt & GPS',
    desc: 'Xác nhận nhân viên đang có mặt đúng tại quán qua vị trí GPS, ảnh chụp check-in hoặc nhận diện khuôn mặt AI. Tự tính giờ làm và lương chính xác.',
    tag: 'Chấm công',
    spanWide: false,
  },
  {
    id: 'package-pay',
    icon: Zap,
    title: 'Thanh toán gói cước dễ dàng',
    desc: 'Chọn gói phù hợp và quét mã chuyển khoản VietQR ngay trong trang quản lý. Hệ thống tự xác nhận và kích hoạt gói nhanh chóng.',
    tag: 'Gói cước',
    spanWide: false,
  },
  {
    id: 'revenue',
    icon: BarChart3,
    title: 'Xem doanh thu mọi lúc',
    desc: 'Theo dõi số đơn hàng, ca làm đang trực và lịch sử thanh toán theo thời gian thực ngay trên điện thoại hoặc máy tính.',
    tag: 'Báo cáo',
    spanWide: false,
  },
  {
    id: 'einvoice',
    icon: Mail,
    title: 'Hóa đơn điện tử gửi Gmail',
    desc: 'Tự tạo phiếu thanh toán gọn gàng và gửi thẳng vào email của khách hàng sau khi hoàn tất đơn.',
    tag: 'Hóa đơn',
    spanWide: false,
  },
  {
    id: 'qr-menu',
    icon: Globe,
    title: 'Thực đơn QR tại bàn',
    desc: 'Khách tự quét mã trên bàn để xem món và gửi đơn về quầy nhanh hơn trong giờ cao điểm.',
    tag: 'Gọi món',
    spanWide: false,
  },
  {
    id: 'pwa',
    icon: Download,
    title: 'Mở dùng ngay, không cần cài',
    desc: 'Mở trực tiếp trên trình duyệt điện thoại iPhone hoặc Android rồi thêm ra màn hình chính.',
    tag: 'Tiện lợi',
    spanWide: false,
  },
];
