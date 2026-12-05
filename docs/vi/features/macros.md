---
sidebar_position: 17
title: Lệnh thực thi nhanh
---

# Lệnh thực thi nhanh

## 1. Lệnh thực thi nhanh là gì?
Lệnh thực thi nhanh là công cụ cho phép bạn đóng gói một "chuỗi" các thao tác liên tiếp trên hệ thống thành một nút bấm duy nhất. Khi bạn bấm nút đó, hệ thống sẽ tự động chạy toàn bộ các thao tác đã cài đặt theo đúng thứ tự.

## 2. Tại sao tính năng này hữu ích?
- **Tiết kiệm thao tác chuột:** Trong quy trình xử lý đơn hàng, sau khi chốt xong, nhân viên thường phải làm 3 việc: (1) Gắn nhãn `Đã Chốt`; (2) Gửi tin nhắn soạn sẵn `/camon`; (3) Đóng hội thoại. Nếu làm tay, bạn mất 5 giây và 4 cú click chuột. Với Macros, bạn chỉ mất đúng 1 click chuột.
- **Tuân thủ quy trình chặt chẽ:** Con người hay quên. Việc tạo sẵn Macros giúp ép nhân viên làm đúng theo lưu trình mà Quản lý đã vạch ra, không ai có thể lấy lý do "Em quên gắn nhãn" được nữa.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thêm mới một Macro
1. Truy cập **Cài đặt** > **Macros**.
2. Bấm nút **Thêm Macro**.
3. Điền Tên Macro (VD: `Chốt Đơn Xong`).
4. Tại phần **Hành động**, bạn bấm nút Thêm hành động và lập ra một chuỗi kịch bản:
   - *Hành động 1:* `Gắn nhãn` -> Chọn nhãn `Chốt_Đơn`.
   - *Hành động 2:* `Gửi tin nhắn` -> Gõ nội dung *"Cảm ơn anh chị đã mua hàng..."*.
   - *Hành động 3:* `Chuyển trạng thái` -> Chọn `Đã đóng`.
5. Bấm **Lưu**.

### 3.2. Sửa và Xóa Macro
1. Tại danh sách Macros, bấm biểu tượng **Bút chì** để sửa. Ví dụ bạn muốn thêm một hành động nữa: *Chuyển cuộc trò chuyện này cho nhân viên Kế toán để đối soát.* Bạn chỉ cần thêm Action `Assign Agent`.
2. Bấm biểu tượng **Thùng rác** để xóa nếu Macro này không còn phù hợp với quy trình mới của công ty.

### 3.3. Kích hoạt Macro trong Hộp thư (Sử dụng thực tế)
1. Trong màn hình Hộp thư, mở cuộc trò chuyện với một khách hàng đang cần chốt đơn.
2. Ở thanh công cụ bên phải của ô chat, chọn mục **Macros**, bấm vào biểu tượng **Bắt đầu** cạnh Macro `Chốt Đơn Xong` để thực thi lệnh.
3. Ngay lập tức, bạn sẽ thấy hệ thống tự nhảy chữ gửi tin nhắn đi, dán cái tem `Chốt_Đơn` màu đỏ lên màn hình, và tự động thu gọn cuộc trò chuyện lại vì đã được Đóng. Rất nhanh và ảo diệu.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý Khách hàng Boom Hàng:**
1. Doanh nghiệp bán lẻ hay gặp tình trạng các đối thủ dùng nick ảo vào đặt hàng linh tinh rồi không nhận.
2. Quản lý tạo một Macro tên là `Báo Cáo Spam`. Chuỗi hành động gồm:
   - Gắn nhãn `Nick_Ảo`.
   - Xóa thông tin Số điện thoại (Để bộ phận Telesale khỏi mất công gọi).
   - Đóng hội thoại.
3. Nhân viên CSKH khi phát hiện nick ảo, chỉ cần mở mục **Macros** ở cột phải và bấm **Bắt đầu** tại `Báo Cáo Spam`. Không cần cãi cọ, không cần bực mình. Hệ thống tự động dọn dẹp sạch sẽ.
