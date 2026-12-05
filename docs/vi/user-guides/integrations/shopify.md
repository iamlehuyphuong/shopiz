---
title: Hướng dẫn tích hợp Shopify
description: Cách đồng bộ sản phẩm và đơn hàng từ nền tảng Shopify về hệ thống Shopiz để chốt đơn nhanh chóng.
---

# Hướng dẫn tích hợp Shopify

Cách đồng bộ sản phẩm và đơn hàng từ nền tảng Shopify về hệ thống Shopiz để chốt đơn nhanh chóng.

## 1. Yêu cầu chuẩn bị
- Bạn cần có quyền **Store Owner (Chủ gian hàng)** hoặc tài khoản Staff có toàn quyền quản lý Apps trên hệ thống Shopify.
- Cửa hàng Shopify của bạn đang trong trạng thái hoạt động.

## 2. Cách thức kết nối qua OAuth
Vì Shopify là nền tảng e-Commerce toàn cầu được Shopiz hỗ trợ Native (kết nối trực tiếp), bạn không cần phải copy dán API token phức tạp như các nền tảng cũ.

1. Đăng nhập vào hệ thống Shopiz.
2. Truy cập **Cài đặt** > **Tích hợp**.
3. Trong danh sách các ứng dụng Thương mại điện tử, tìm **Shopify** và bấm **Cài đặt**.
4. Bấm **Kết nối tài khoản**.
5. Một hộp thoại hiện ra yêu cầu bạn nhập địa chỉ gian hàng. 
   - Nhập URL cửa hàng của bạn. Định dạng chuẩn là `ten-cua-hang.myshopify.com` (Đuôi gốc của Shopify, không phải domain tuỳ chỉnh bạn mua riêng).
6. Bấm **Xác nhận**. Hệ thống tự động chuyển hướng bạn sang trang đăng nhập của Shopify.
7. Đăng nhập Shopify (nếu chưa đăng nhập). Một màn hình cảnh báo xuất hiện hỏi bạn có muốn cài đặt ứng dụng **Shopiz Connector** không.
8. Bấm **Cài đặt ứng dụng**.
9. Quá trình xử lý diễn ra trong vài giây, sau đó Shopify sẽ điều hướng bạn trở lại giao diện Shopiz. Cửa sổ báo **Kết nối thành công**.

## 3. Thời gian đồng bộ dữ liệu
Ngay sau khi kết nối, Shopiz sẽ kích hoạt một tiến trình nền để kéo dữ liệu từ Shopify về:
- **Danh mục Sản phẩm:** Bao gồm Tên, Hình ảnh, Giá bán, Phân loại (Size/Màu sắc) và Tồn kho.
- **Đơn hàng:** Lịch sử đơn hàng gần đây của các khách hàng (nếu khớp SĐT/Email).

> [!NOTE]
> Quá trình đồng bộ lần đầu tiên có thể mất từ **5 - 15 phút** tuỳ thuộc vào việc bạn có vài chục hay vài ngàn sản phẩm. Các lần thay đổi sau này (VD: bạn sửa giá trên Shopify) sẽ được đồng bộ theo thời gian thực nhờ cơ chế Webhook.
