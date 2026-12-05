---
sidebar_position: 10
title: Thuộc tính tùy chỉnh
---

# Thuộc tính tùy chỉnh

## 1. Thuộc tính tùy chỉnh là gì?
Mặc định, hồ sơ khách hàng của Shopiz chỉ có các trường cơ bản như Tên, SĐT, Email, Quốc gia. Tuy nhiên, mỗi doanh nghiệp lại có những dữ liệu đặc thù riêng cần lưu trữ. Thuộc tính tùy chỉnh là tính năng cho phép bạn **tự định nghĩa thêm các trường dữ liệu mới** để nhúng vào hồ sơ khách hàng hoặc hồ sơ hội thoại.

## 2. Tại sao tính năng này hữu ích?
- **Biến hình linh hoạt:** Nhờ Custom Attributes, Shopiz có thể phục vụ mọi ngành nghề. 
  - Ngành Spa tạo trường `Loại da` (Khô/Dầu).
  - Ngành Giáo dục tạo trường `Điểm thi IELTS đầu vào` (Số).
  - Ngành B2B tạo trường `Website công ty`.
- **Kích hoạt tự động hóa:** Các thuộc tính này không chỉ để trưng bày, mà còn có thể làm "Điều kiện kích hoạt" cho các Kịch bản tự động. (Ví dụ: Nếu trường `Hạng thành viên` = `VIP`, hệ thống tự động ưu tiên phân luồng hội thoại cho Trưởng nhóm trực).

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thêm mới Thuộc tính
*Lưu ý: Chỉ Quản trị viên mới có quyền thiết lập.*
1. Truy cập **Cài đặt** > **Thuộc tính tùy chỉnh**.
2. Bấm nút **Thêm thuộc tính**.
3. Điền thông tin cơ bản:
   - **Tên hiển thị:** VD `Hạng Thành Viên`.
   - **Loại áp dụng:** Chọn `Hội thoại` hoặc `Liên hệ`. *Mẹo: "Hạng thành viên" gắn với con người nên chọn Contact. "Lý do hủy đơn" gắn với phiên chat nên chọn Conversation.*
   - **Kiểu dữ liệu:** Có nhiều lựa chọn: `Văn bản`, `Số`, `Liên kết`, `Ngày tháng`, `Danh sách thả xuống`, `Hộp kiểm`. *Trong trường hợp này, chọn List.*
4. Nếu chọn List, nhập các giá trị: `Thường`, `Silver`, `Gold`, `Diamond`.
5. Bấm **Tạo**.

### 3.2. Cập nhật dữ liệu cho Khách hàng (Sử dụng thực tế)
1. Sau khi tạo xong, một trường dữ liệu mới tên là `Hạng Thành Viên` sẽ tự động xuất hiện ở cột bên phải của tất cả các phiên chat.
2. Khi nhân viên chat với khách, nhân viên có thể bấm vào trường này, một menu thả xuống sẽ hiện ra.
3. Nhân viên chọn `Gold` và hệ thống tự động lưu lại.

### 3.3. Sửa và Xóa Thuộc tính
1. Trong màn hình **Cài đặt > Thuộc tính tùy chỉnh**, bạn có thể bấm nút **Sửa** (để bổ sung thêm hạng `Platinum` vào List) hoặc **Xóa**.
2. *Cảnh báo nghiêm trọng:* Việc Xóa một Thuộc tính sẽ XÓA VĨNH VIỄN toàn bộ dữ liệu của thuộc tính đó trên tất cả các hồ sơ khách hàng. (Tất cả những ai đang là `Gold` hay `Silver` sẽ bị mất dữ liệu này). Hãy suy nghĩ thật kỹ trước khi Xóa.

## 4. Thực tiễn áp dụng
**Kịch bản Lấy dữ liệu Ngày sinh để Chăm sóc tự động:**
1. Quản lý tạo một Custom Attribute tên là `Ngày Sinh Nhật`, kiểu dữ liệu là `Date (Ngày tháng)`.
2. Nhân viên CSKH khi chat hỏi thăm khách: *"Chị cho em xin ngày sinh để tháng sinh nhật em gửi Voucher giảm giá nhé"*. Khách trả lời: `15/08/1995`.
3. Nhân viên chọn lịch ở cột bên phải, set ngày `15/08/1995` cho trường `Ngày Sinh Nhật` vừa tạo.
4. Quản lý dùng tính năng **Chiến dịch**, thiết lập một chiến dịch chạy ngầm: *"Quét toàn bộ CRM, ai có trường `Ngày Sinh Nhật` trùng với ngày hôm nay thì tự động gửi tin nhắn Zalo kèm mã Voucher"*. Quy trình CSKH hoàn toàn được tự động hóa.
