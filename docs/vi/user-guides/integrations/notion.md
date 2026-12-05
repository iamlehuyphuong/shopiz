---
title: Hướng dẫn tích hợp Notion
description: Cách xuất dữ liệu khách hàng hoặc thông tin nội bộ từ Shopiz sang một cơ sở dữ liệu của Notion.
---

# Hướng dẫn tích hợp Notion

Cách xuất dữ liệu khách hàng hoặc thông tin nội bộ từ Shopiz sang một cơ sở dữ liệu của Notion.

## 1. Yêu cầu chuẩn bị
- Bạn cần một tài khoản Notion và quyền quản trị vào không gian làm việc mà bạn muốn kết nối.
- Notion không dùng cho việc chốt đơn như KiotViet, mà thích hợp để quản lý Leads, lưu trữ tài liệu CSKH, hoặc làm một bảng CRM nội bộ tuỳ biến.

## 2. Cách kết nối bằng Notion Integration

Vì Notion bảo mật dữ liệu dưới dạng Block/Database, bạn cần tạo một "Integration" nội bộ trên Notion để Shopiz được phép truy cập.

1. Đăng nhập vào trình duyệt trang [Notion My Integrations](https://www.notion.so/my-integrations).
2. Bấm nút **New integration (Tạo tích hợp mới)**.
3. Điền các thông tin:
   - **Name:** Shopiz Connection
   - **Associated workspace:** Chọn Workspace của công ty bạn.
   - Giữ nguyên các quyền mặc định.
4. Bấm **Submit**.
5. Màn hình sẽ chuyển sang trang **Secrets**. Bạn copy chuỗi **Internal Integration Token** (Bắt đầu bằng chữ `secret_...`).

## 3. Kết nối trên Shopiz
1. Truy cập **Cài đặt** > **Tích hợp** trong hệ thống Shopiz.
2. Tìm thẻ **Notion** và bấm **Cài đặt**.
3. Bấm **Kết nối**, dán đoạn **Integration Token** của Notion vào cửa sổ. Bấm **Xác nhận**.

## 4. Cấp quyền truy cập cho Database cụ thể
Khác với các ứng dụng khác, Notion mặc định chặn ứng dụng nhìn thấy các trang tài liệu của bạn để đảm bảo quyền riêng tư. Bạn phải chỉ định thủ công trang nào Shopiz được phép xem:

1. Mở trang Notion (Chứa bảng Database bạn dùng làm CRM).
2. Nhìn lên góc phải màn hình, bấm vào biểu tượng dấu **3 chấm (...)**.
3. Kéo xuống dưới, chọn **Connect to (Kết nối tới)**.
4. Gõ tên Integration bạn vừa tạo (Ví dụ: `Shopiz Connection`) và bấm xác nhận để thêm nó vào trang này.
5. Lúc này, tích hợp của bạn đã hoàn thành 100% và Shopiz có thể đẩy dữ liệu vào Database CRM này trên Notion.
