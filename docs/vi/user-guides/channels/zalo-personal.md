---
title: Hướng dẫn kết nối Zalo Cá nhân
description: Hướng dẫn đồng bộ tin nhắn từ tài khoản Zalo cá nhân vào hệ thống Shopiz bằng phương thức quét mã QR.
---

# Hướng dẫn kết nối Zalo Cá nhân

Hướng dẫn đồng bộ tin nhắn từ tài khoản Zalo cá nhân vào hệ thống Shopiz bằng phương thức quét mã QR.

## 1. Tại sao lại dùng Zalo Cá nhân?
Mặc dù Zalo OA là kênh chính thống cho doanh nghiệp, nhưng chi phí gửi tin nhắn Zalo OA khá đắt đỏ, và thói quen của người dùng Việt Nam vẫn thích chat với Zalo cá nhân của các nhân viên Sales hơn. 
Shopiz hỗ trợ đồng bộ Zalo Cá nhân độc quyền để giúp quản lý tập trung tin nhắn của đội ngũ Sales mà không tốn phí ZCA.

## 2. Cách thức hoạt động
Cơ chế này hoạt động tương tự như việc bạn đăng nhập Zalo Web. Shopiz sẽ tạo ra một máy chủ "đóng vai" trình duyệt web của bạn để nhận tin nhắn trực tiếp.

## 3. Các bước thiết lập

1. Truy cập **Cài đặt** > **Hộp thư** > **Thêm hộp thư**.
2. Chọn biểu tượng **Zalo Cá nhân**.
3. (Tuỳ chọn) Nhập **Proxy tùy chỉnh** nếu bạn muốn tài khoản Zalo này đăng nhập qua một địa chỉ IP riêng. Hỗ trợ dạng `http://user:pass@ip:port`, `IP:PORT:USER:PASS` hoặc `IP:PORT`.
4. Bấm **Tạo mới QR**. Giao diện sẽ hiển thị một **Mã QR Code**.
5. Dùng điện thoại đang đăng nhập Zalo cá nhân của nhân viên đó, mở phần **Quét mã QR**.
6. Quét mã hiển thị trên màn hình Shopiz và xác nhận **Đăng nhập trên máy tính**.
7. Hệ thống sẽ tự động điền Tên hộp thư dựa trên tên Zalo của nhân viên đó (Ví dụ: `Zalo - Nguyễn Văn A`).
8. Hệ thống sẽ kết nối thành công và chuyển trạng thái sang **Đã kết nối**. Danh sách bạn bè Zalo được tự động đồng bộ thành Liên hệ trong Shopiz. Lưu ý: Shopiz sẽ chỉ nhận các tin nhắn mới phát sinh kể từ thời điểm kết nối, tính năng đồng bộ lịch sử hội thoại và tin nhắn cũ hiện chưa được hỗ trợ trên kênh Zalo cá nhân.

## 4. Cấu hình Hộp thư (Sau kết nối)
Sau khi kết nối thành công, bạn hãy truy cập vào **Cài đặt** > **Hộp thư**, chọn Hộp thư vừa kết nối để thiết lập các tính năng nâng cao thông qua các tab:

- **Cài đặt:** Đổi tên hộp thư, cập nhật ảnh đại diện, bật/tắt tính năng tự động phân công (Auto-assignment).
- **Kết nối lại:** Hiển thị mã QR mới để bạn quét và khôi phục kết nối trong trường hợp phiên đăng nhập Zalo bị văng ra (ví dụ: do nhân viên vô tình đăng nhập Zalo Web trên trình duyệt khác).
- **Nhân viên phụ trách:** Chọn các nhân viên hoặc Nhóm được phép xem và trả lời tin nhắn của kênh này.
- **Giờ làm việc:** Đặt lịch làm việc cho kênh. Khách nhắn tin ngoài giờ sẽ tự động nhận được thông báo vắng mặt.
- **CSAT:** Bật tính năng tự động gửi bảng khảo sát mức độ hài lòng (Chấm sao) cho khách hàng sau khi cuộc hội thoại được đánh dấu Đã giải quyết.
- **Cấu hình trợ lý ảo:** Cho phép Trợ lý AI tham gia vào hộp thư này (Chỉ đọc để nháp, hoặc cho phép AI tự động trả lời khách).
- **Thương mại điện tử (E-commerce):** Liên kết hộp thư này với một cửa hàng cụ thể để đồng bộ đơn hàng chính xác.

## 5. Tính năng dành riêng cho Zalo cá nhân
- **Nhóm Zalo:** Tin nhắn trong các nhóm Zalo mà tài khoản tham gia cũng đổ về Shopiz. Cột bên phải hội thoại nhóm hiển thị **Thành viên nhóm**.
- **Đa dạng nội dung:** Gửi và nhận ảnh (một hoặc nhiều ảnh), video, file, sticker, danh thiếp, link và thả cảm xúc (reaction). Bạn có thể trích dẫn (reply) một tin nhắn cụ thể.
- **Đồng bộ nhãn:** Tab **Đồng bộ nhãn** của hộp thư kéo các nhãn phân loại bạn đã đặt trong Zalo về thành Nhãn của Shopiz.
- **Hẹn chăm sóc:** Trong cột bên phải hội thoại, mục **Hẹn chăm sóc** cho phép đặt lịch gọi lại hoặc nhắn lại khách, có thể lặp theo tuần/tháng/năm và nhắc trước 1 ngày. Bật **Tạo nhắc hẹn trên Zalo** để lịch hẹn xuất hiện luôn trong cuộc trò chuyện Zalo.
- **Lời mời kết bạn và lời chào mặc định:** Trong tab **Cấu hình**, đặt sẵn nội dung gửi kèm khi Shopiz (hoặc Trợ lý AI) gửi lời mời kết bạn cho khách.
- **Tự động liên hệ qua Zalo:** Ở hộp thư của kênh khác (ví dụ Facebook, Website), bật **Tự động gửi tin nhắn Zalo** trong tab **Cấu hình**. Khi khách để lại số điện thoại, Shopiz dùng các tài khoản Zalo cá nhân bạn chọn (luân phiên) để gửi lời mời kết bạn và tin nhắn chào.
- **Kiểm tra kết nối:** Shopiz tự phát hiện khi phiên Zalo bị đăng xuất, hiển thị cảnh báo và nút **Kết nối lại** trên hộp thư.

## 6. Những lưu ý đặc biệt quan trọng

> [!CAUTION]
> **Quy tắc 1 thiết bị:** Theo chính sách của Zalo, mỗi tài khoản cá nhân chỉ được đăng nhập trên MỘT trình duyệt web tại cùng một thời điểm. 
> Do đó, nếu nhân viên đang liên kết Zalo cá nhân vào Shopiz, họ **tuyệt đối không được** tự ý đăng nhập thêm trên `chat.zalo.me` bằng trình duyệt web. Nếu làm vậy, kết nối trên Shopiz sẽ bị văng ra và bạn phải thao tác quét QR lại từ đầu. Việc dùng Zalo PC app trên máy tính vẫn được phép.

- Đây là cách kết nối **không chính thức** của Zalo. Zalo có thể hạn chế hoặc khoá tài khoản nếu phát hiện hành vi bất thường, ví dụ gửi kết bạn hàng loạt. Hãy dùng với tần suất tự nhiên.
- Khi nhân viên nghỉ việc, Admin có thể thao tác Đăng xuất tài khoản này ngay trên Shopiz để đảm bảo an toàn thông tin.
