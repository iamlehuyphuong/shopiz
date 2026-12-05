---
title: Kịch bản Xử lý Khiếu nại
description: Cách thiết lập một quy trình bắt chuông báo động tự động khi có khách hàng VIP phàn nàn hoặc sử dụng từ ngữ căng thẳng.
---

# Kịch bản Xử lý Khiếu nại

Trong quá trình chăm sóc khách hàng, việc phát hiện và xử lý kịp thời các khách hàng đang bức xúc là vô cùng quan trọng. Tài liệu này hướng dẫn bạn cách thiết lập một hệ thống tự động nhận diện ngôn từ căng thẳng và báo động ngay lập tức cho cấp quản lý.

## 1. Bài toán thực tế
Bộ phận CSKH một ngày nhận 1000 tin nhắn. Trong số đó có 1 tin nhắn từ khách hàng hạng VIP phàn nàn về thái độ nhân viên và đòi huỷ hợp đồng (dùng từ ngữ rất gay gắt). 
Nếu tin nhắn này bị chìm trong 1000 tin khác và 4 tiếng sau nhân viên mới check, công ty sẽ mất một khách hàng lớn.

Mục tiêu: Cần một hệ thống tự động "đánh hơi" thấy nguy hiểm, đánh dấu khẩn cấp và gọi Giám đốc vào giải quyết ngay lập tức.

## 2. Giải pháp Thiết lập trên Shopiz

Chúng ta sẽ kết hợp 3 tính năng: **Nhãn**, **Quy trình tự động** và **Tích hợp Slack**.

### Bước 1: Tạo Nhãn cảnh báo
1. Vào **Cài đặt** > **Nhãn**.
2. Tạo một nhãn tên là `Khẩn cấp - Khiếu nại`. Chọn màu **Đỏ rực** để thật sự nổi bật.

### Bước 2: Thiết lập Quy trình tự động nhận diện ngôn từ
1. Vào **Cài đặt** > **Quy trình tự động**.
2. Bấm **Thêm luật mới**.
3. **Sự kiện:** `Tin nhắn mới`.
4. **Điều kiện:** 
   - Điều kiện 1: `Nội dung tin nhắn` > `Chứa từ` > Nhập các từ: `tẩy chay, lừa đảo, thái độ, làm ăn kiểu gì, huỷ đơn, bực mình`.
   - (Tuỳ chọn) Điều kiện 2 (Nhấn nút **AND**): `Nhãn hội thoại` > `Chứa` > `Khách VIP`. (Chỉ áp dụng nếu trước đó khách này đã được đánh nhãn VIP).
5. **Hành động:**
   - Hành động 1: `Gắn nhãn` > Chọn nhãn `Khẩn cấp - Khiếu nại` đã tạo ở Bước 1.
   - Hành động 2: `Đổi độ ưu tiên` > Chọn mức `Cao nhất`.
   - Hành động 3: `Gửi tin nhắn` > *Chào anh/chị, Shopiz đã nhận được phản hồi. Quản lý cấp cao sẽ trực tiếp liên hệ anh/chị trong 5 phút tới.* (Tự động xoa dịu khách trước).
6. Bấm **Lưu**.

### Bước 3: Cấu hình báo động sang Slack cho Giám đốc
1. Vào **Cài đặt** > **Tích hợp** > **Slack**.
2. Thực hiện kết nối Slack (Xem bài Hướng dẫn kết nối Slack), chọn kênh nhận thông báo là `#urgent-alerts`.
3. Chỉ tick chọn ô: `Hội thoại bị thay đổi trạng thái (conversation_status_changed)`.

## 3. Luồng hoạt động thực tế
1. Khách hàng nhắn tin: *"Shop làm ăn kiểu gì đấy, tôi muốn huỷ đơn!"*.
2. Ngay lập tức, Quy trình tự động bắt được chữ "làm ăn kiểu gì" và "huỷ đơn".
3. Hội thoại tự động chớp đỏ với nhãn `Khẩn cấp - Khiếu nại`, nhảy vọt lên đầu danh sách chat của nhân viên nhờ mức độ ưu tiên Cao nhất.
4. Khách hàng lập tức nhận được tin nhắn xoa dịu.
5. Cùng lúc đó, điện thoại của Giám đốc (đang cài app Slack) reo lên tin nhắn báo động. Giám đốc có thể bấm vào link trong Slack để nhảy thẳng vào màn hình chat của khách này trên Shopiz để xin lỗi và xử lý.
