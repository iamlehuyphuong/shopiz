---
title: Kịch bản Thiết lập Doanh nghiệp (0 đến 1)
description: Hướng dẫn cấu trúc lại toàn bộ quy trình chăm sóc khách hàng cho một công ty mới sử dụng Shopiz.
---

# Kịch bản Thiết lập Doanh nghiệp (0 đến 1)

Tài liệu này hướng dẫn bạn cách cấu trúc lại toàn bộ quy trình chăm sóc khách hàng từ con số 0 cho một doanh nghiệp mới trên Shopiz. Bằng cách sử dụng tính năng Tự động phân công và Phân quyền, bạn có thể tạo ra một luồng làm việc khoa học, gọn gàng và hiệu quả.

## 1. Bài toán thực tế
Công ty A có 1 Fanpage, 1 Zalo OA, 10 nhân viên Sales và 2 nhân viên Kỹ thuật (CSKH sau bán). 
Hiện tại các nhân viên đang dùng chung một tài khoản Facebook và Zalo, dẫn đến tình trạng "giẫm chân nhau" (người này đọc tin của người kia), không đo lường được ai chốt đơn tốt hơn.

## 2. Giải pháp Thiết lập trên Shopiz

Thay vì để 12 người nhìn thấy mọi thứ lộn xộn, chúng ta sẽ cấu hình Shopiz để **Tự động chia việc** và **Phân quyền chặt chẽ**.

### Bước 1: Tạo Vai trò
1. Vào **Cài đặt** > **Vai trò tùy chỉnh**.
2. Tạo Vai trò **Sales**: Chỉ cấp quyền `conversation_participating_manage` (Chỉ thấy hội thoại được giao) và `sales_manage`.
3. Tạo Vai trò **Kỹ thuật**: Chỉ cấp quyền `conversation_participating_manage` (Không cấp quyền chốt đơn).

### Bước 2: Khai báo Nhân viên & Nhóm
1. Vào **Nhân viên**, mời 12 người vào bằng Email. Nhớ gán đúng Vai trò vừa tạo ở Bước 1.
2. Vào **Nhóm**, tạo 2 nhóm:
   - `Đội Sales` (Thêm 10 người Sales vào đây).
   - `Đội Kỹ thuật` (Thêm 2 bạn CSKH vào đây).

### Bước 3: Tạo và Phân quyền Hộp thư
1. Vào **Hộp thư**, kết nối Fanpage và Zalo OA.
2. Tại phần Cài đặt của cả 2 hộp thư này, mục **Cộng tác viên**, hãy thêm `Đội Sales` và `Đội Kỹ thuật` vào. (Lúc này 12 người mới bắt đầu có quyền vào Hộp thư).

### Bước 4: Thiết lập chia việc Tự động
Chúng ta không muốn Quản lý phải ngồi chia tay từng tin nhắn cho 10 bạn Sales.
1. Tại Cài đặt Hộp thư > Chọn mục **Cộng tác viên**.
2. Tìm tính năng **Tự động phân công** và bật nó lên.
3. Kể từ lúc này, cứ có 1 khách nhắn tin vào Fanpage, hệ thống sẽ tự động quay vòng chia đều cho 10 bạn Sales (Mỗi bạn 1 khách). Các bạn Sales sẽ không bao giờ thấy khách của nhau.

### Bước 5: Phân luồng cho Kỹ thuật
Vậy khi nào thì khách được chuyển cho Kỹ thuật? 
1. Vào **Cài đặt** > **Quy trình tự động**.
2. Tạo một luật:
   - **Sự kiện:** Tin nhắn mới.
   - **Điều kiện:** Nội dung tin nhắn Chứa các từ: `lỗi, hỏng, bảo hành, không chạy, đổi trả`.
   - **Hành động:** 
     - *Hành động 1:* Gán nhãn `Bảo hành`.
     - *Hành động 2:* Chuyển người phụ trách sang `Đội Kỹ thuật`.
3. Nhờ quy tắc này, cứ khách nào chat phàn nàn sự cố, hệ thống sẽ tự động giật khách đó ra khỏi tay bạn Sales và chuyển thẳng sang màn hình của 2 bạn Kỹ thuật.

## 3. Kết quả đạt được
- Hệ thống chat gọn gàng. Nhân viên nào vào ca trực chỉ thấy đúng danh sách khách hàng của mình.
- Tự động chia lại luồng khách hàng ưu tiên (Bảo hành) để xử lý nhanh, không bắt khách phải chờ Sales chuyển ban.
- Giám đốc có thể vào phần **Báo cáo** xem đích danh bạn Sales A tháng này được chia bao nhiêu khách, chốt được bao nhiêu đơn.
