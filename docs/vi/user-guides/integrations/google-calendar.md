---
title: Hướng dẫn tích hợp Google Calendar
description: Cho Trợ lý AI xem lịch trống và đặt lịch hẹn trực tiếp vào Google Calendar của doanh nghiệp.
---

# Hướng dẫn tích hợp Google Calendar

Cho Trợ lý AI xem lịch trống và đặt lịch hẹn trực tiếp vào Google Calendar của doanh nghiệp.

## 1. Tích hợp này làm được gì?
Phù hợp với spa, phòng khám, trung tâm đào tạo, showroom hoặc bất kỳ mô hình cần **hẹn giờ** với khách.

Sau khi kết nối, Trợ lý AI có thêm bốn công cụ:
- **Lịch trống (check_availability):** Tra các khung giờ còn trống trong lịch.
- **Đặt lịch (book_meeting):** Tạo sự kiện trên lịch chính (primary) của tài khoản Google đã kết nối, thêm email khách làm người tham dự. Google gửi thư mời cho khách.
- **Hủy lịch (cancel_meeting):** Huỷ sự kiện đã đặt và báo cho khách.
- **Lấy link đặt lịch (get_booking_link):** Gửi khách đường dẫn tự chọn giờ.

Nhân viên cũng có thể dùng các công cụ này qua **Copilot** trong khung chat.

## 2. Kết nối
1. Vào **Cài đặt** > **Tích hợp**.
2. Tìm thẻ **Google Calendar**, bấm **Kết nối**.
3. Đăng nhập tài khoản Google của doanh nghiệp và **chấp thuận** quyền truy cập lịch. Nên dùng tài khoản dùng chung (ví dụ `lichhen@congty.vn`) thay vì tài khoản cá nhân của một nhân viên.
4. Quay lại Shopiz, thẻ Google Calendar hiển thị email đã kết nối.

Mỗi tài khoản Shopiz kết nối một lịch Google. Để đổi lịch, bấm **Ngắt kết nối** rồi kết nối lại bằng tài khoản khác.

## 3. Bật công cụ cho Trợ lý AI
1. Vào **ShopizAI** > chọn Trợ lý AI.
2. Trong phần công cụ, bật **Lịch trống**, **Đặt lịch**, **Hủy lịch** và **Lấy link đặt lịch**.
3. Thêm vào kịch bản của AI hướng dẫn về giờ làm việc, thời lượng mỗi buổi và thông tin cần hỏi khách (tên, số điện thoại, email để nhận thư mời).
4. Kiểm tra trong tab **Thử nghiệm** bằng câu như *"Mình muốn đặt lịch soi da chiều mai"*.

> [!NOTE]
> Nếu bạn đang dùng **Calendly**, Shopiz sẽ ưu tiên đặt lịch qua Calendly cho các công cụ đặt lịch của Copilot. Chỉ nên kết nối một trong hai để tránh nhầm lẫn.

## 4. Với bản tự triển khai
Quản trị viên cần tạo OAuth Client trên Google Cloud Console, khai báo **Google OAuth Client ID / Secret** trong Super Admin và thêm redirect URI:

```
https://<ten-mien-shopiz>/google_calendar/callback
```

Xem thêm tại [Cấu hình hệ thống](/docs/self-hosting/configuration).
