---
title: Cấu hình Webhooks
description: Tài liệu dành cho đội ngũ IT (Lập trình viên) để lắng nghe sự kiện từ Shopiz và bắn dữ liệu ra các hệ thống nội bộ ERP khác.
---

# Cấu hình Webhooks

Tài liệu dành cho đội ngũ IT (Lập trình viên) để lắng nghe sự kiện từ Shopiz và bắn dữ liệu ra các hệ thống nội bộ ERP khác.

## 1. Webhook là gì?
Nếu API là việc hệ thống của bạn chủ động lên Shopiz "hỏi" xem có tin nhắn mới không, thì Webhook hoạt động ngược lại: Mỗi khi có một sự kiện mới xảy ra trên Shopiz (Khách nhắn tin, Tạo đơn hàng, Đổi nhãn), Shopiz sẽ "bắn" ngay một gói dữ liệu sang địa chỉ máy chủ của bạn.

## 2. Cách thiết lập Webhook

1. Vào **Cài đặt** > **Tích hợp** > Tìm thẻ **Webhooks**, bấm **Cấu hình**.
2. Bấm **Thêm Webhook mới**.
3. Nhập **URL** máy chủ của bạn (Phải là đường dẫn HTTPS, ví dụ: `https://my-erp.com/api/shopiz/webhook`).
4. Tại mục **Sự kiện**, chọn chính xác các loại sự kiện máy chủ của bạn muốn lắng nghe. Đừng chọn tất cả nếu không cần thiết để tránh làm quá tải server của bạn.
5. Bấm **Tạo Webhook**.

## 3. Các sự kiện được hỗ trợ
Hệ thống hiện hỗ trợ bắn dữ liệu cho các sự kiện sau (Dữ liệu trả về định dạng JSON):
- `conversation_created`: Khi có một phiên chat mới được tạo.
- `conversation_status_changed`: Khi phiên chat bị Đóng hoặc Mở lại.
- `message_created`: Bất cứ khi nào có tin nhắn mới (Cả tin khách gửi và tin nhân viên gửi). Dữ liệu này thường dùng để vẽ báo cáo hoặc backup tin nhắn về server riêng.
- `contact_created`, `contact_updated`: Khi có khách hàng mới hoặc thay đổi SĐT/Email.
- `order_created`, `order_updated`: Khi nhân viên tạo đơn hàng trên khung chat Shopiz.

> [!TIP]
> **Bảo mật:** Bạn có thể verify payload đến từ Shopiz bằng cách kiểm tra Header của request. Trong quá trình code thử nghiệm, bạn có thể dùng dịch vụ như [Webhook.site](https://webhook.site) để hứng thử payload xem cấu trúc dữ liệu JSON.
