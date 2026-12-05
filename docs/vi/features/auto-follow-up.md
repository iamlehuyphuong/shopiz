---
sidebar_position: 19
title: Tự động bám đuổi
description: Tự động nhắn lại cho khách im lặng theo lịch định sẵn bằng tin nhắn soạn trước, Macro hoặc Trợ lý AI.
---

# Tự động bám đuổi

## 1. Tự động bám đuổi là gì?
Khách hỏi giá rồi im lặng là chuyện xảy ra hàng ngày. **Tự động bám đuổi** theo dõi những hội thoại mà nhân viên hoặc AI đã trả lời nhưng khách chưa phản hồi, và tự động nhắn lại sau một khoảng thời gian bạn đặt. Mỗi lần nhắn có thể là một tin soạn sẵn, một Macro, hoặc một lời nhắn do Trợ lý AI viết theo ngữ cảnh.

## 2. Tại sao tính năng này hữu ích?
- **Không bỏ sót khách nguội:** Nhân viên không cần nhớ "khách này hỏi hôm qua chưa trả lời".
- **Nhắn đúng giờ vàng:** Bạn có thể ép mọi tin bám đuổi gửi vào một khung giờ cố định trong ngày, ví dụ 9h sáng, thay vì rải rác lúc nửa đêm.
- **Tự dừng khi không cần:** Khách trả lời, nhân viên nhắn tiếp, hoặc hội thoại được đóng là chuỗi bám đuổi tự huỷ.

## 3. Hướng dẫn thiết lập
Tính năng được cấu hình **theo từng hộp thư**.

1. Vào **Cài đặt** > **Hộp thư**, chọn hộp thư cần bật.
2. Trong tab **Cài đặt**, tìm mục **Tự động bám đuổi** và bật **Kích hoạt chuỗi hành động bám đuổi**.
3. Thiết lập các thông số:
   - **Khoảng cách giữa các lần (giờ):** Thời gian chờ sau tin nhắn cuối trước khi bám đuổi.
   - **Số lần bám đuổi tối đa:** Tối đa 15 lần cho một hội thoại.
   - **Chế độ đếm lịch:** *Chờ kể từ tin nhắn cuối* (gửi đúng sau N giờ) hoặc *Cố định trong ngày* (chờ ít nhất N giờ rồi gửi vào **Khung giờ vàng** bạn chọn, theo múi giờ đã đặt).
4. Với **mỗi lần** bám đuổi, chọn **Phương thức xử lý**:
   - **Tin nhắn soạn sẵn:** Nhập nội dung cố định, có thể khác nhau cho lần 1, lần 2, lần 3.
   - **Chạy Macro:** Chọn một Macro, ví dụ gửi tin kèm gắn nhãn "Đang bám đuổi".
   - **Giao cho Trợ lý AI:** AI đọc lại hội thoại và tự viết lời nhắn. Bạn có thể thêm **Kịch bản Trợ lý AI** cho từng lần, ví dụ *"Lần 2: tặng mã giảm 10% nếu khách chưa chốt"*.
5. Bấm **Cập nhật**.

## 4. Cơ chế hoạt động
- Chuỗi bắt đầu khi nhân viên hoặc AI gửi tin và khách **chưa trả lời**. Shopiz ghi một dòng hoạt động trong hội thoại: *"Đã lên lịch bám đuổi lúc 09:00 06/12/2026"*.
- Đến giờ, hệ thống kiểm tra lại trước khi gửi. Chuỗi **tự huỷ** nếu khách đã trả lời, hội thoại đã được giải quyết, hoặc nhân viên đã huỷ bám đuổi bằng tay.
- Nếu nhân viên gửi thêm tin trước giờ hẹn, lịch cũ bị bỏ và lịch mới được tính từ tin nhắn mới nhất. Số lần bám đuổi được đếm lại từ đầu khi có người thật tham gia.
- Tin do AI hoặc hệ thống gửi không làm đếm lại số lần, nên chuỗi sẽ dừng đúng ở **Số lần tối đa**.
- Tính năng **không áp dụng** cho hộp thư Website Live Chat.

> [!WARNING]
> Facebook, Instagram, WhatsApp và Zalo OA chỉ cho phép nhắn tự do trong cửa sổ 24 giờ (hoặc 7 ngày với một số kênh) kể từ tin cuối của khách. Nếu lịch bám đuổi rơi ngoài cửa sổ này, Shopiz **tự huỷ lần gửi đó** và ghi chú lý do vào hội thoại để tránh kênh của bạn bị khoá. Hãy đặt khoảng cách dưới 24 giờ cho các kênh này.

## 5. Thực tiễn áp dụng
**Kịch bản phễu 3 chạm cho shop mỹ phẩm:**
1. Lần 1 (sau 4 giờ, Tin nhắn soạn sẵn): *"Chị còn băn khoăn gì về set dưỡng da không ạ? Em gửi thêm review của khách cho chị tham khảo nhé."*
2. Lần 2 (sau 24 giờ, Giao cho Trợ lý AI, kịch bản: *tặng freeship nếu khách chốt hôm nay*).
3. Lần 3 (sau 48 giờ, Chạy Macro): gửi lời cảm ơn, gắn nhãn `Khách nguội` và chuyển hội thoại sang **Đã giải quyết**.
Khách trả lời ở bất kỳ chạm nào, chuỗi dừng và nhân viên tiếp quản.
