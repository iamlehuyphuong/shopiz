---
title: Hướng dẫn kết nối Telegram
description: Các bước tạo Telegram Bot qua BotFather và lấy Bot Token để tích hợp vào Shopiz.
---

# Hướng dẫn kết nối Telegram

Các bước tạo Telegram Bot qua BotFather và lấy Bot Token để tích hợp vào Shopiz.

## 1. Cách thức hoạt động
Telegram không cho phép kết nối tài khoản cá nhân. Thay vào đó, bạn phải tạo một con Bot. Khách hàng sẽ tìm kiếm và nhắn tin cho con Bot này trên Telegram, và Shopiz sẽ hứng các tin nhắn đó.

## 2. Tạo Bot trên Telegram
Toàn bộ quá trình tạo Bot được thực hiện ngay trên ứng dụng Telegram của bạn thông qua một "ông trùm bot" tên là **BotFather**.

1. Mở ứng dụng Telegram trên máy tính hoặc điện thoại.
2. Tìm kiếm người dùng có tên `@BotFather` (Có tích xanh chính chủ). Bấm Start để bắt đầu trò chuyện.
3. Gõ lệnh `/newbot` và gửi đi.
4. BotFather sẽ hỏi bạn muốn đặt tên cho Bot là gì. Bạn nhập Tên hiển thị (VD: `Shopiz Support`).
5. BotFather hỏi bạn muốn đặt Username là gì. Lưu ý username phải kết thúc bằng chữ "bot" (VD: `shopiz_support_bot`).
6. Nếu thành công, BotFather sẽ gửi một tin nhắn chúc mừng dài, trong đó chứa một đoạn mã rất quan trọng là **HTTP API Token** (Ví dụ: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`).
7. Hãy lưu lại đoạn Token này.

## 3. Thiết lập trên Shopiz
1. Mở ứng dụng Shopiz, vào **Cài đặt** > **Hộp thư**.
2. Bấm **Thêm hộp thư** và chọn biểu tượng **Telegram**.
3. Hệ thống sẽ hiển thị một biểu mẫu ngắn:
   - **Tên hộp thư:** Nhập tên quản lý nội bộ.
   - **Bot Token:** Dán đoạn mã HTTP API Token vừa lấy được từ BotFather ở Bước 2.
4. Bấm **Tạo Hộp thư**.
5. Thêm nhân viên/đội nhóm được phép quản lý Hộp thư này.

> [!TIP]
> Bạn có thể sử dụng lại BotFather (Lệnh `/setuserpic`) để tải ảnh đại diện lên cho con Bot của mình trông chuyên nghiệp hơn. Mọi hình ảnh/file đính kèm mà khách hàng gửi qua Telegram sẽ được Shopiz tự động tải về và hiển thị mượt mà.

## 4. Cấu hình Hộp thư (Sau kết nối)
Sau khi kết nối thành công, bạn hãy truy cập vào **Cài đặt** > **Hộp thư**, chọn Hộp thư vừa kết nối để thiết lập các tính năng nâng cao thông qua các tab:

- **Cài đặt:** Đổi tên hộp thư, cập nhật ảnh đại diện, bật/tắt tính năng tự động phân công (Auto-assignment) và thiết lập Lời chào mừng.
- **Nhân viên phụ trách:** Chọn các nhân viên hoặc Nhóm được phép xem và trả lời tin nhắn của kênh này.
- **Giờ làm việc:** Đặt lịch làm việc cho kênh. Khách nhắn tin ngoài giờ sẽ tự động nhận được thông báo vắng mặt.
- **CSAT:** Bật tính năng tự động gửi bảng khảo sát mức độ hài lòng (Chấm sao) cho khách hàng sau khi cuộc hội thoại được đánh dấu Đã giải quyết.
- **Cấu hình trợ lý ảo:** Cho phép Trợ lý AI tham gia vào hộp thư này (Chỉ đọc để nháp, hoặc cho phép AI tự động trả lời khách).
- **Thương mại điện tử (E-commerce):** Liên kết hộp thư này với một cửa hàng cụ thể để đồng bộ đơn hàng chính xác.
