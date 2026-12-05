---
sidebar_position: 22
title: Cam kết chất lượng
---

# Cam kết chất lượng

## 1. Cam kết chất lượng là gì?
Cam kết chất lượng hay SLA là các "vạch kẻ đỏ" giới hạn thời gian mà nhân sự buộc phải tuân thủ khi chăm sóc khách hàng. Trên Shopiz, bạn có thể thiết lập các mốc thời gian tối đa để nhân viên phải: (1) Trả lời câu hỏi đầu tiên của khách, (2) Trả lời các tin nhắn tiếp theo, và (3) Xử lý dứt điểm vấn đề để đóng hội thoại.

## 2. Tại sao tính năng này hữu ích?
- **Giữ vững phong độ dịch vụ:** Khách hàng thời nay thiếu kiên nhẫn. Đôi khi chỉ chậm 10 phút, họ đã sang mua của đối thủ. Việc thiết lập SLA giúp ép nhân viên vào khuôn khổ tốc độ, tạo ra trải nghiệm dịch vụ xuất sắc.
- **Cảnh báo sớm:** Hệ thống không đợi đến lúc nhân viên vi phạm rồi mới phạt. Nó có bộ đếm lùi thời gian thực. Nếu một tin nhắn sắp hết hạn SLA, hệ thống sẽ chớp đỏ cảnh báo để nhân viên chú ý giải quyết ngay.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Tạo mới một Chính sách SLA
1. Vào menu **Cài đặt** > **Cam kết chất lượng**.
2. Bấm nút **Thêm chính sách SLA**.
3. Nhập Tên chính sách. (Ví dụ: `SLA Khách VIP`).
4. Thiết lập các hạn mức thời gian:
   - **Thời gian phản hồi đầu tiên:** Ví dụ điền `5 phút`. (Tức là từ lúc khách mở chat lần đầu, trong 5 phút phải có người trả lời).
   - **Thời gian phản hồi tiếp theo:** Ví dụ điền `10 phút`. (Các câu chat qua lại sau đó, mỗi lần khách nhắn lại thì không được để họ chờ quá 10p).
   - **Thời gian xử lý dứt điểm:** Ví dụ điền `24 giờ`. (Không được ngâm 1 ca khiếu nại qua ngày hôm sau).
5. (Tùy chọn): Bật tính năng chỉ tính giờ trong **Giờ làm việc** nếu bạn không muốn nhân viên bị phạt khi khách nhắn lúc 2h sáng.
6. Bấm **Lưu**.

### 3.2. Áp dụng SLA vào Hội thoại (Sử dụng)
SLA sau khi tạo không tự động chạy. Bạn phải kết hợp với **Automations (Tự động hóa)** để áp dụng nó cho các nhóm khách hàng cụ thể.
1. Vào menu **Tự động hóa**, tạo một quy trình mới.
2. Điều kiện: `Nhãn` = `Khách VIP`.
3. Hành động: Chọn `Áp dụng SLA` -> Chọn chính sách `SLA Khách VIP` vừa tạo ở trên.
4. Từ nay, hễ khách VIP nhắn tin, chiếc đồng hồ đếm ngược 5 phút sẽ lập tức kích hoạt chạy lùi.

### 3.3. Xem báo cáo vi phạm SLA
1. Ở màn hình Hộp thư, những hội thoại nào vi phạm sẽ bị gắn một biểu tượng còi báo động màu đỏ.
2. Để xem báo cáo tổng thể, Quản lý vào menu **Báo cáo** > Tab **SLA**. Bạn sẽ thấy tỷ lệ phần trăm các cuộc chat đạt tiêu chuẩn và danh sách các nhân viên thường xuyên làm "trễ deadline".

## 4. Thực tiễn áp dụng
**Kịch bản Bảo vệ chỉ số gian hàng TikTok Shop:**
Sàn TikTok Shop quy định cực kỳ khắt khe: Nếu shop để khách chờ trả lời quá 5 phút, tỷ lệ phản hồi sẽ giảm, dẫn đến gian hàng bị bóp tương tác (giảm traffic).
1. Chủ shop tạo một chính sách SLA tên là `Luật TikTok Shop`. Thiết lập *Thời gian phản hồi đầu tiên* là `4 phút`.
2. Dùng Tự động hóa áp dụng chính sách này cho mọi tin nhắn đổ về từ kênh TikTok Shop.
3. Khi nhân viên trực page, trên màn hình các luồng chat TikTok sẽ có một đồng hồ đếm lùi màu xanh báo `04:00`.
4. Nếu nhân viên lơ là, khi đồng hồ chạy về `00:30` (còn 30 giây), màn hình sẽ chớp đỏ, kèm tiếng chuông cảnh báo. Nhân viên giật mình lao vào gõ tin nhắn phản hồi.
5. Nhờ vậy, Shopiz giúp gian hàng duy trì Response Rate luôn ở mức 100%, được sàn buff thêm đơn hàng một cách cực kỳ hiệu quả!
