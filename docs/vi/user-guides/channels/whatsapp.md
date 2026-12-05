---
title: Hướng dẫn kết nối WhatsApp
description: Cách đăng ký và liên kết WhatsApp Cloud API của Meta vào hệ thống quản lý hộp thư đa kênh Shopiz.
---

# Hướng dẫn kết nối WhatsApp

Cách đăng ký và liên kết WhatsApp Cloud API của Meta vào hệ thống quản lý hộp thư đa kênh Shopiz.

## 1. Yêu cầu chuẩn bị
Khác với ứng dụng WhatsApp thông thường bạn dùng trên điện thoại, để kết nối với các hệ thống CSKH, bạn bắt buộc phải sử dụng **WhatsApp Business API** (còn gọi là Cloud API do Meta cung cấp).

Bạn cần có quyền quản trị viên trên **Meta Business Manager** chứa tài khoản WhatsApp Business của doanh nghiệp.

## 2. Các bước thiết lập trên Shopiz
Thay vì phải cấu hình Cloud API thủ công trên Meta Developers phức tạp, Shopiz đã tích hợp sẵn luồng Embedded Signup giúp bạn kết nối nhanh gọn.

1. Truy cập **Cài đặt** > **Hộp thư** > **Thêm hộp thư**.
2. Chọn biểu tượng **WhatsApp**.
3. Bấm **Kết nối với Facebook**.
4. Đăng nhập bằng tài khoản Facebook đang giữ quyền quản trị viên Business Manager.
5. Meta sẽ hiển thị màn hình "Kết nối WhatsApp Business với Shopiz". Bấm **Tiếp tục**.
6. Chọn (hoặc tạo mới) Tài khoản Meta Business Manager và Tài khoản WhatsApp Business.
7. Chọn Số điện thoại WhatsApp bạn muốn sử dụng để chat với khách hàng.
8. Bấm **Hoàn tất**.
9. Sau khi cấp quyền thành công, cửa sổ Meta sẽ tự đóng lại và Shopiz sẽ hiển thị trạng thái kết nối thành công. 
10. Toàn bộ thiết lập Webhook sẽ được Shopiz tự động cấu hình ngầm với Meta, bạn không cần thao tác thêm.

## 3. Cấu hình Hộp thư (Sau kết nối)
Sau khi kết nối thành công, bạn hãy truy cập vào **Cài đặt** > **Hộp thư**, chọn Hộp thư vừa kết nối để thiết lập các tính năng nâng cao thông qua các tab:

- **Cài đặt:** Đổi tên hộp thư, cập nhật ảnh đại diện, bật/tắt tính năng tự động phân công (Auto-assignment) và thiết lập Lời chào mừng.
- **Nhân viên phụ trách:** Chọn các nhân viên hoặc Nhóm được phép xem và trả lời tin nhắn của kênh này.
- **Giờ làm việc:** Đặt lịch làm việc cho kênh. Khách nhắn tin ngoài giờ sẽ tự động nhận được thông báo vắng mặt.
- **CSAT:** Bật tính năng tự động gửi bảng khảo sát mức độ hài lòng (Chấm sao) cho khách hàng sau khi cuộc hội thoại được đánh dấu Đã giải quyết.
- **Cấu hình trợ lý ảo:** Cho phép Trợ lý AI tham gia vào hộp thư này (Chỉ đọc để nháp, hoặc cho phép AI tự động trả lời khách).
- **Thương mại điện tử (E-commerce):** Liên kết hộp thư này với một cửa hàng cụ thể để đồng bộ đơn hàng chính xác.
