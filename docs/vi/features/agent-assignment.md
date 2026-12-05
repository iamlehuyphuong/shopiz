---
sidebar_position: 8
title: Phân bổ nhân sự
---

# Phân bổ nhân sự

## 1. Phân bổ nhân sự là gì?
Phân bổ nhân sự hay Chia việc là thuật toán máy học giúp tự động định tuyến các cuộc trò chuyện mới của khách hàng vào đúng cho từng cá nhân nhân viên cụ thể theo các luật được thiết lập sẵn, thay vì để tất cả nhân viên tự do "bốc" khách trong một bể chung.

## 2. Tại sao tính năng này hữu ích?
- **Đảm bảo công bằng:** Tránh tình trạng tranh giành khách hàng (nhất là trong bộ phận Sales có tính Hoa hồng), hoặc hiện tượng ỷ lại (để trôi tin nhắn vì nghĩ người khác sẽ trả lời).
- **Phản hồi siêu tốc:** Thuật toán luôn kiểm tra trạng thái của nhân viên. Nó sẽ bỏ qua những nhân viên đang "Ngoại tuyến" hoặc đang ăn trưa, và dồn tin nhắn cho những nhân viên đang "Trực tuyến", đảm bảo khách luôn được chăm sóc ngay lập tức.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Các thuật toán phân bổ chính
Hệ thống hỗ trợ cấu hình ở cấp độ Hộp thư. 
1. Vào **Cài đặt** > **Hộp thư**. Bấm nút Sửa ở kênh bạn muốn thiết lập (Ví dụ: Fanpage FB).
2. Tìm đến mục **Quy tắc phân bổ**.
3. Có hai tùy chọn chính để bạn thiết lập:
   - **Xoay vòng:** Chia đều tăm tắp. Khách 1 vào anh A, Khách 2 vào chị B, Khách 3 vào anh C, Khách 4 lại vòng về anh A.
   - **Theo năng lực/Khối lượng (Capacity-based):** Hệ thống sẽ đếm số tin nhắn đang mở của từng người. Ai đang rảnh nhất (ít chat nhất) sẽ được ưu tiên nhận khách mới.

### 3.2. Cấu hình Trạng thái làm việc
Để thuật toán hoạt động chính xác, nhân viên PHẢI khai báo trạng thái thực của mình.
1. Ở góc dưới cùng bên trái màn hình (Click vào Avatar cá nhân).
2. Nhân viên có thể chuyển đổi giữa các trạng thái:
   - **Trực tuyến:** Sẵn sàng nhận khách mới.
   - **Đang bận:** Vẫn ở trong hệ thống để trả lời khách cũ, nhưng thuật toán sẽ NGƯNG đẩy khách mới vào. Dùng khi nhân viên đang phải xử lý một case khiếu nại hóc búa cần sự tập trung.
   - **Ngoại tuyến:** Đã tắt máy nghỉ làm.

### 3.3. Phân bổ thủ công
Thuật toán tự động là quy tắc chung, nhưng con người vẫn có thể can thiệp:
1. Mở một phiên chat.
2. Tại cột bên phải, mục **Chi tiết cuộc trò chuyện**, chọn dropdown ở phần **Người phụ trách**.
3. Chọn một tên nhân viên khác để đá (transfer) cuộc trò chuyện này sang cho họ xử lý.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý giờ nghỉ trưa:**
1. Công ty có luật: Ca trưa từ 12h-13h30, Đội Sales có 10 người thì 8 người đi ngủ, chỉ để 2 người trực.
2. 8 người đi ngủ bấm chuyển trạng thái thành **Ngoại tuyến**. 2 người trực giữ trạng thái **Trực tuyến**.
3. Khi khách hàng nhắn tin tới lúc 12h30, thuật toán **Xoay vòng** sẽ quét thấy 8 người kia đang Offline nên bỏ qua. Nó chỉ chia luân phiên khách cho đúng 2 người đang thức để trả lời.
4. Đến 13h30, 8 người kia thức dậy, bật lại trạng thái **Trực tuyến**. Thuật toán lập tức ghi nhận và chia việc lại đều cho cả 10 người. Mọi thứ vận hành trơn tru mà Quản lý không cần phải can thiệp sắp xếp.
