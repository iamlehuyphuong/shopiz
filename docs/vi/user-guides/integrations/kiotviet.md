---
title: Hướng dẫn tích hợp KiotViet
description: Cách lấy thông tin Client ID, Client Secret và kết nối phần mềm quản lý bán hàng KiotViet với Shopiz.
---

# Hướng dẫn tích hợp KiotViet

Cách lấy thông tin Client ID, Client Secret và kết nối phần mềm quản lý bán hàng KiotViet với Shopiz.

## 1. Tại sao cần tích hợp KiotViet?
KiotViet là phần mềm quản lý kho và bán hàng phổ biến nhất Việt Nam. Việc kết nối KiotViet giúp nhân viên CSKH của bạn khi đang chat trên Shopiz có thể:
- Xem ngay tồn kho thực tế của một sản phẩm.
- Lên đơn hàng trực tiếp ngay trong khung chat mà không cần chuyển tab.
- Tự động trừ tồn kho và đồng bộ doanh thu sang hệ thống báo cáo của KiotViet.

## 2. Cách lấy thông tin cấu hình từ KiotViet

Để kết nối với một ứng dụng bên ngoài như Shopiz, KiotViet yêu cầu bạn phải lấy mã uỷ quyền API (Client ID và Secret).

1. Đăng nhập vào trang quản lý (Cửa hàng) của KiotViet (VD: `https://ten-gian-hang.kiotviet.vn/#/`).
2. Nhìn lên góc phải màn hình, bấm vào nút **Thiết lập** (Bánh răng) > Chọn **Thiết lập cửa hàng**.
3. Ở menu bên trái, chọn tab **Thiết lập kết nối API**.
4. Bấm nút **Thêm mới kết nối**.
5. Nhập tên kết nối (VD: `Shopiz Connect`) và bấm Lưu.
6. Hệ thống KiotViet sẽ tự động sinh ra cho bạn một cặp khóa bao gồm:
   - **Mã Client Id** (Thường là một chuỗi UUID rất dài)
   - **Mã bảo mật (Mã Secret)**
7. Hãy bôi đen và **COPY** hai mã này lại (Bạn không nên chia sẻ mã bảo mật này cho bất cứ ai ngoài quản trị viên hệ thống).

## 3. Các bước kết nối trên Shopiz

1. Quay trở lại giao diện Shopiz.
2. Truy cập **Cài đặt** > **Tích hợp**.
3. Tìm thẻ ứng dụng **KiotViet**, bấm **Cài đặt**.
4. Bấm **Kết nối tài khoản**. Một hộp thoại sẽ hiện ra yêu cầu nhập thông tin cấu hình.
5. Tại hộp thoại này, hãy điền 3 thông tin:
   - **Client ID:** Dán mã Client Id vừa copy ở bước 2.
   - **Client Secret:** Dán Mã bảo mật vừa copy ở bước 2.
   - **Gian hàng:** Nhập đúng tên miền gian hàng KiotViet của bạn (chỉ lấy phần tên, ví dụ `ten-gian-hang`, KHÔNG lấy phần `.kiotviet.vn`).
6. Bấm xác nhận kết nối. Shopiz sẽ mất một vài phút để đồng bộ toàn bộ danh mục Sản phẩm và số lượng Tồn kho từ KiotViet về.

> [!NOTE]
> Mặc định, nếu sản phẩm của bạn trên KiotViet có cài đặt Quản lý theo Lô/Hạn sử dụng, tính năng đồng bộ tồn kho vẫn hoạt động bình thường, nhưng khi xuất bán, hệ thống sẽ ưu tiên trừ vào lô hàng có hạn sử dụng gần nhất theo nguyên tắc FIFO.
