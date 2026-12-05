---
title: Hướng dẫn tích hợp WooCommerce
description: Hướng dẫn tạo API Key trên WordPress để kết nối cửa hàng WooCommerce của bạn với Shopiz.
---

# Hướng dẫn tích hợp WooCommerce

Hướng dẫn tạo API Key trên WordPress để kết nối cửa hàng WooCommerce của bạn với Shopiz.

## 1. Yêu cầu chuẩn bị
- Bạn cần tài khoản Admin (Quản trị viên tối cao) của website WordPress đang cài đặt plugin WooCommerce.
- Website của bạn phải cài đặt chứng chỉ bảo mật SSL (tức là đường dẫn web bắt đầu bằng `https://`). Nếu là `http://`, WooCommerce sẽ từ chối cung cấp API Key.

## 2. Tạo REST API Key trên WooCommerce
Do WordPress là mã nguồn mở lưu trữ độc lập trên máy chủ của bạn, Shopiz không thể "đăng nhập tự động" mà cần bạn cấp chìa khoá API thủ công.

1. Đăng nhập vào trang quản trị WordPress (thường là `tenmien.com/wp-admin`).
2. Ở thanh menu bên trái, tìm đến **WooCommerce** > **Cài đặt**.
3. Chuyển sang tab **Nâng cao**.
4. Bấm vào mục con **REST API**.
5. Bấm nút **Thêm khóa**.
6. Điền các thông tin để nhận diện:
   - **Mô tả:** Nhập `Shopiz Integration` để sau này biết key này cấp cho ai.
   - **Người dùng:** Chọn tài khoản Admin của bạn.
   - **Quyền:** Bắt buộc chọn **Đọc/Ghi**. Nếu chỉ để Đọc, nhân viên Shopiz sẽ không tạo được đơn hàng mới vào WooCommerce.
7. Bấm **Tạo khóa API**.
8. Hệ thống sẽ trả về 2 đoạn mã quan trọng. BẠN PHẢI COPY CHÚNG NGAY, vì nếu tải lại trang, chúng sẽ bị ẩn vĩnh viễn:
   - **Consumer Key** (Mã khoá khách hàng)
   - **Consumer Secret** (Bảo mật khách hàng)

## 3. Kết nối trên Shopiz
1. Truy cập Shopiz, vào **Cài đặt** > **Tích hợp**.
2. Tìm thẻ **WooCommerce**, bấm **Cài đặt**.
3. Bấm **Kết nối**. Hộp thoại xuất hiện yêu cầu bạn điền 3 thông tin:
   - **URL Cửa hàng:** Điền đường link trang web của bạn (VD: `https://www.cuahangcuatoi.com`). Nhớ phải có `https://`.
   - **Consumer Key:** Dán mã vừa copy ở bước trên.
   - **Consumer Secret:** Dán mã bảo mật vừa copy.
4. Bấm **Kết nối**. Shopiz sẽ ping thử đến máy chủ của bạn. Nếu thông tin hợp lệ, màn hình sẽ báo thành công.

> [!WARNING]
> Nếu bạn đổi tên miền website hoặc nâng cấp máy chủ làm thay đổi IP dẫn đến chứng chỉ SSL bị lỗi, kết nối WooCommerce với Shopiz sẽ bị đứt. Trong trường hợp đó, bạn cần xoá kết nối cũ và làm lại thao tác trên.
