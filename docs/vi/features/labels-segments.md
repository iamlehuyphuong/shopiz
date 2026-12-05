---
sidebar_position: 11
title: Nhãn và phân khúc
---

# Nhãn và phân khúc

## 1. Nhãn và phân khúc là gì?
Đây là hệ thống phân loại kép giúp bạn kiểm soát hàng ngàn cuộc hội thoại:
- **Nhãn:** Là các thẻ màu rực rỡ được dán thủ công hoặc tự động lên các Hội thoại/Liên hệ nhằm đánh dấu trạng thái nhanh (VD: `Đã Chốt Đơn`, `Khách Sỉ`, `Chờ Thanh Toán`, `Gấp`).
- **Phân khúc:** Là một bộ lọc tự động "Lưu lại". Thay vì mỗi ngày bạn phải thiết lập 3 bước lọc để tìm ra *"Những khách hàng Nam, ở Hà Nội, có Nhãn Đã Chốt Đơn"*, bạn có thể lưu bộ lọc đó lại thành một Phân khúc tên là `Khách Nam HN Chốt Đơn`.

## 2. Tại sao tính năng này hữu ích?
- **Phân loại trực quan (Nhìn là hiểu):** Một màn hình đầy chữ sẽ gây mỏi mắt. Việc dán các thẻ màu đỏ (`Lỗi/Khiếu Nại`) hay xanh lá (`Đã Chuyển Khoản`) giúp nhân viên và quản lý chỉ nhìn lướt qua danh sách chat cũng biết được ưu tiên cần xử lý.
- **Theo dõi phễu khách hàng:** Phân khúc đóng vai trò như một phễu bán hàng. Nhìn vào danh sách Segments ở sidebar, bạn sẽ thấy ngay con số: `Khách Mới (500) -> Đang Tư Vấn (200) -> Chờ Thanh Toán (50) -> Đã Chốt Đơn (10)`.
- **Targeting chuẩn xác:** Khi chạy chiến dịch gửi tin hàng loạt, bạn chỉ cần chọn gửi cho Phân khúc `Đã Chốt Đơn`, tránh spam làm phiền nhóm `Khiếu Nại`.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thêm, Sửa, Xóa Nhãn
1. Vào **Cài đặt** > **Nhãn**.
2. Bấm **Tạo nhãn**.
3. Nhập Tên nhãn (Ví dụ: `Khách VIP`), Viết tắt (VD: `VIP`), và **Chọn màu sắc** (Nên chọn màu nổi bật để dễ nhận diện).
4. Bấm **Tạo**.
5. Để Sửa hoặc Xóa, sử dụng các nút hành động tương ứng ở bên phải danh sách Nhãn. *Lưu ý: Xóa Nhãn sẽ gỡ thẻ đó ra khỏi tất cả các hội thoại đang được gắn.*

### 3.2. Gắn Nhãn vào Hội thoại (Sử dụng thực tế)
Khi đang trong khung chat với khách hàng:
- **Cách 1:** Ở cột thông tin bên phải, mục **Nhãn**, click vào dấu `+` và chọn tên Nhãn bạn muốn gắn.
- **Cách 2 (Phím tắt siêu tốc):** Ngay tại ô nhập tin nhắn, gõ dấu ngã `#`. Danh sách các nhãn sẽ bung ra, bạn chỉ việc dùng phím mũi tên lên/xuống để chọn và ấn Enter. Ví dụ: gõ `#VIP` rồi Enter.

### 3.3. Tạo Phân khúc
1. Ở danh sách Hộp thư, bấm vào nút **Bộ lọc** hình cái phễu.
2. Thiết lập điều kiện: Chọn `Trạng thái hội thoại` = `Đang mở` VÀ `Nhãn` chứa `Khách Sỉ`.
3. Lúc này hệ thống lọc ra được 20 cuộc trò chuyện. Bạn hãy bấm vào nút **Lưu bộ lọc**.
4. Đặt tên là `Khách Sỉ Đang Tư Vấn`.
5. Từ nay, một thư mục tên `Khách Sỉ Đang Tư Vấn` sẽ xuất hiện cứng ở cột menu bên trái. Bạn chỉ việc click vào đó là xem được cập nhật thời gian thực.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý khủng hoảng Khách phàn nàn:**
1. Doanh nghiệp có một đợt hàng bị lỗi đóng gói, nhiều khách hàng nhắn tin phàn nàn.
2. Quản lý tạo nhanh một Nhãn màu Đỏ tên là `Lỗi_Đóng_Gói`.
3. Yêu cầu toàn bộ nhân viên tư vấn: *"Ai gặp khách chửi vì rách bao bì, lập tức gắn nhãn `Lỗi_Đóng_Gói` và đóng hội thoại, không tự ý trả lời"*.
4. Quản lý tạo một Phân khúc tên `Xử lý Khủng Hoảng` chứa điều kiện lọc là Nhãn `Lỗi_Đóng_Gói`.
5. Giám đốc CSKH mở Phân khúc này ra, thấy toàn bộ danh sách khách hàng đang tức giận được gom gọn vào một chỗ. Giám đốc sẽ đích thân đọc từng case và duyệt phương án đền bù đồng loạt.
