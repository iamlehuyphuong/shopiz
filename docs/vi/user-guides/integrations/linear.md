---
title: Hướng dẫn tích hợp Linear
description: Đồng bộ thẻ lỗi và Yêu cầu hỗ trợ trực tiếp từ khung chat Shopiz sang hệ thống Linear để đội IT xử lý.
---

# Hướng dẫn tích hợp Linear

Đồng bộ thẻ lỗi và Yêu cầu hỗ trợ trực tiếp từ khung chat Shopiz sang hệ thống Linear để đội IT xử lý.

## 1. Giới thiệu chức năng
Nếu bạn đang kinh doanh phần mềm hoặc các dịch vụ kỹ thuật, khách hàng thường xuyên nhắn tin báo lỗi ứng dụng hoặc yêu cầu tính năng mới. Thay vì nhân viên CSKH phải copy-paste nội dung đó sang Linear (phần mềm quản lý Issue chuyên dụng cho IT), tính năng Tích hợp Linear giúp họ tạo Ticket chỉ bằng 1 cú click ngay trong lúc chat với khách.

## 2. Cách kết nối bằng Linear API Key

1. Đăng nhập vào tài khoản [Linear.app](https://linear.app).
2. Ở góc trên cùng bên trái, bấm vào Tên Workspace của bạn > Chọn **Settings (Cài đặt)**.
3. Kéo xuống mục **Account (Tài khoản)** > Chọn **API**.
4. Tại phần **Personal API keys**, nhập tên Key (VD: `Shopiz Connector`) và bấm **Tạo khoá**.
5. Một chuỗi mã API cực dài sẽ hiện ra (Bắt đầu bằng chữ `lin_api_...`). BẠN PHẢI COPY CHUỖI NÀY LẠI vì Linear sẽ không cho xem lại lần thứ 2.
6. Trở lại trang điều khiển Shopiz, vào **Cài đặt** > **Tích hợp**.
7. Tìm thẻ **Linear** và bấm **Cài đặt**.
8. Bấm **Kết nối**, dán đoạn API Key vừa lấy vào ô nhập liệu. Bấm **Xác nhận**.

## 3. Cách tạo Ticket Linear ngay trong lúc Chat

1. Trở về màn hình **Hộp thư đa kênh**. Mở một cuộc hội thoại mà khách hàng đang phàn nàn về lỗi.
2. Nhìn sang thanh công cụ bên phải, bạn sẽ thấy một tab mới mang tên **Linear**.
3. Bấm vào nút **Tạo Lỗi mới**.
4. Một biểu mẫu hiện ra, bạn chỉ việc chọn:
   - **Dự án**: Đẩy về dự án Frontend hay Backend?
   - **Tiêu đề**: Đặt tên lỗi (VD: *Nút đăng ký bị liệt trên iOS*).
   - **Mô tả**: Bạn có thể copy một đoạn chat của khách dán vào đây.
5. Bấm **Tạo**.
6. Một Ticket sẽ được bắn thẳng sang Linear. Kèm theo đó, trong Linear sẽ tự động chứa một đường Link trỏ ngược lại cuộc hội thoại này trên Shopiz để lập trình viên có thể đọc được bối cảnh cuộc trò chuyện nếu cần.
