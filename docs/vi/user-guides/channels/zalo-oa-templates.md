---
title: Mẫu tin Zalo OA và thông báo đơn hàng
description: Tạo mẫu tin giao dịch Zalo OA và tự động gửi khi đơn hàng đổi trạng thái.
---

# Mẫu tin Zalo OA và thông báo đơn hàng

Tạo mẫu tin giao dịch Zalo OA và tự động gửi khi đơn hàng đổi trạng thái.

## 1. Tại sao cần mẫu tin?
Zalo OA chỉ cho phép nhắn tin tự do trong một khoảng thời gian sau khi khách tương tác. Để báo khách về đơn hàng, thanh toán hay vận chuyển ngoài khoảng thời gian đó, bạn cần dùng **tin giao dịch** hoặc **tin truyền thông** của Zalo OA. Shopiz cho phép bạn soạn các mẫu tin này và gắn chúng với từng trạng thái đơn hàng.

## 2. Tạo mẫu tin
1. Vào **Cài đặt** > **Hộp thư**, chọn hộp thư Zalo OA.
2. Mở tab **Mẫu tin nhắn** và bấm **Tạo mẫu mới**.
3. Điền thông tin:
   - **Tên mẫu:** Tên nội bộ, ví dụ `Xác nhận đơn hàng`.
   - **Loại mẫu:** Đơn hàng, Thanh toán, Vận chuyển, OTP, Tích điểm (các loại tin giao dịch) hoặc Truyền thông.
   - **Tiêu đề** và **Nội dung**. Dùng biến dạng `{{order_id}}` để chèn dữ liệu, ví dụ: `Đơn hàng {{order_id}} của bạn đã được xác nhận`.
   - **Tiêu đề nút** và **URL nút** (không bắt buộc), ví dụ nút *Xem đơn hàng*.
   - **Trạng thái:** Chỉ mẫu **Đang hoạt động** mới được dùng để gửi.
4. Bấm **Tạo mẫu**.

> [!NOTE]
> Tin giao dịch và tin truyền thông Zalo OA có thể bị tính phí theo chính sách của Zalo và cần OA đủ điều kiện gửi. Hãy kiểm tra số dư và quyền gửi trên trang quản trị Zalo OA.

## 3. Tự động gửi khi đơn đổi trạng thái
1. Trong cùng hộp thư Zalo OA, mở tab **Thương mại điện tử**.
2. Ở phần ánh xạ mẫu tin, chọn mẫu cho từng trạng thái đơn: Đã xác nhận, Đang xử lý, Đang giao, Đã giao, Đã hủy, Hoàn trả.
3. Với mỗi biến trong mẫu, chọn dữ liệu đơn hàng tương ứng (tên khách, mã đơn, tổng tiền, trạng thái, tên hộp thư...).
4. Bấm **Lưu cấu hình bán hàng**.

Khi một đơn hàng của hội thoại Zalo OA đổi trạng thái, Shopiz gửi mẫu tin đã ánh xạ. Nếu trạng thái đó chưa có mẫu, Shopiz gửi tin nhắn văn bản theo **Mẫu thông báo đơn hàng** chung của hộp thư.

## 4. Mẫu thông báo đơn hàng cho các kênh khác
Facebook, Instagram, Telegram, Zalo cá nhân, TikTok và TikTok Shop không dùng mẫu tin Zalo. Với các kênh này, vào tab **Thương mại điện tử** của hộp thư, bật **Tuỳ biến mẫu thông báo** và soạn nội dung văn bản cho từng trạng thái. Bấm **Điền mẫu mặc định** để có sẵn mẫu tiếng Việt, rồi nhấn vào các thẻ biến để chèn tên khách, mã đơn, tổng tiền.
