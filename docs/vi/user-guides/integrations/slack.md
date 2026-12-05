---
title: Hướng dẫn tích hợp Slack
description: Cấu hình gửi thông báo tự động từ Shopiz sang các kênh nội bộ của công ty trên nền tảng Slack.
---

# Hướng dẫn tích hợp Slack

Cấu hình gửi thông báo tự động từ Shopiz sang các kênh nội bộ của công ty trên nền tảng Slack.

## 1. Mục đích của tích hợp Slack
Slack là công cụ nhắn tin và làm việc nhóm cực kỳ phổ biến. Với Shopiz, bạn không cần phải luôn mở tab ứng dụng để túc trực. Thay vào đó, bạn có thể biến Slack thành trung tâm chỉ huy bằng cách cài đặt:
- Bắn thông báo vào Slack khi có cuộc trò chuyện mới.
- Bắn thông báo khi có một khách hàng bị đánh nhãn "Khiếu nại/Căng thẳng" (để Giám đốc nhảy vào giải quyết).
- Cập nhật khi có Đơn hàng mới.

## 2. Các bước kết nối trên Shopiz

Vì Slack đã được hỗ trợ kết nối trực tiếp, quá trình cài đặt rất đơn giản.

1. Truy cập **Cài đặt** > **Tích hợp**.
2. Tìm thẻ ứng dụng **Slack** và bấm **Cài đặt**.
3. Bấm **Kết nối Slack**.
4. Trình duyệt sẽ chuyển hướng bạn đến trang xác thực của Slack.com.
5. Đăng nhập vào không gian làm việc của công ty bạn (Ví dụ: `mycompany.slack.com`).
6. Một màn hình xuất hiện hỏi: "Shopiz đang yêu cầu quyền truy cập vào Workspace của bạn".
7. Quan trọng nhất: Tại ô thả xuống **Gửi thông báo tới kênh nào**, hãy chọn một kênh bạn đã tạo sẵn (VD: kênh `#customer-support` hoặc `#hot-alerts`).
8. Bấm **Cho phép**.
9. Sau khi cấp quyền thành công, Shopiz sẽ thông báo **Đã kết nối**.

## 3. Tùy chỉnh thông báo
Mặc định, Shopiz sẽ gửi mọi thông báo (Cuộc gọi nhỡ, Tin nhắn mới) vào kênh Slack bạn vừa chọn. Để thay đổi các sự kiện được phép gửi sang Slack:
1. Tại giao diện Cài đặt thẻ Slack trong Shopiz, bấm biểu tượng **Bánh răng**.
2. Tick chọn các sự kiện mà bạn muốn Slack nhận:
   - `conversation_created` (Hội thoại mới)
   - `message_created` (Tin nhắn mới)
   - `conversation_status_changed` (Hội thoại bị thay đổi trạng thái)
3. Bấm **Lưu thay đổi**.

> [!TIP]
> Bạn có thể kết nối nhiều tài khoản/nhiều kênh Slack khác nhau để định tuyến. Ví dụ: Kênh `#sales` chỉ nhận đơn hàng mới, kênh `#customer-support` nhận tin nhắn phàn nàn.
