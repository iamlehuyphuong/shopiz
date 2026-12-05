---
title: Hướng dẫn cấu hình Website Live Chat
description: Cách tạo ô cửa sổ Chat để gắn lên Website của doanh nghiệp, giúp khách hàng nhắn tin trực tiếp với nhân viên.
---

# Hướng dẫn cấu hình Website Live Chat

Cách tạo ô cửa sổ Chat để gắn lên Website của doanh nghiệp, giúp khách hàng nhắn tin trực tiếp với nhân viên.

## 1. Tính năng của Website Live Chat

Khi thiết lập kênh Website, hệ thống sẽ cấp cho bạn một đoạn mã Javascript. Khi chèn đoạn mã này vào mã nguồn website (hoặc qua Google Tag Manager), một cửa sổ bong bóng chat sẽ xuất hiện ở góc dưới màn hình.
- Khách truy cập web có thể nhắn tin trực tiếp, gửi ảnh, file đính kèm.
- Khi khách rời web và quay lại, lịch sử hội thoại vẫn được giữ nguyên.
- Nhân viên có thể yêu cầu khách để lại Email/SĐT ngay trong khung chat để tiện liên hệ lại (Pre-chat form).

## 2. Cách khởi tạo trên Shopiz

1. Vào **Cài đặt** > **Hộp thư**.
2. Bấm nút **Thêm hộp thư**.
3. Chọn biểu tượng **Website**.
4. Bạn sẽ cần điền các thông tin cấu hình cho Website của mình:
   - **Tên trang web:** Tên miền website (VD: `shopiz.pro`).
   - **Tên miền gốc:** Nhập địa chỉ chính xác để hệ thống chặn các domain lạ gắn lén widget của bạn (VD: `https://shopiz.pro`).
   - **Màu sắc giao diện (Mã HEX):** Chọn màu sắc chủ đạo của bong bóng chat sao cho đồng bộ với nhận diện thương hiệu của bạn (VD: `#FF5733`).
   - **Lời chào mừng:** Câu chào sẽ hiện ra khi khách mở khung chat. VD: *Chào bạn, tôi có thể giúp gì cho bạn hôm nay?*
5. Bấm **Tạo Hộp thư**.

## 3. Chèn Mã Javascript lên Website

Sau khi tạo thành công, Shopiz sẽ hiển thị một khối mã `<script>`.
Bạn hãy nhấp vào nút **Copy (Sao chép)** khối mã này.

Có 2 cách phổ biến để chèn vào Web:
### Cách 1: Gắn trực tiếp vào Mã nguồn (Dành cho Coder)
Mở file HTML gốc của trang web (thường là `index.html` hoặc file footer dùng chung cho mọi trang). Dán đoạn mã này vào ngay phía trên thẻ đóng `</body>`. Lưu lại và tải bản cập nhật lên server.

### Cách 2: Dùng Google Tag Manager
Nếu web của bạn đã cài GTM, việc này cực kỳ đơn giản và không cần phiền đến IT:
1. Đăng nhập vào GTM, chọn **Thẻ** > **Tạo Mới**.
2. Loại thẻ: Chọn **HTML Tùy chỉnh**.
3. Dán đoạn mã của Shopiz vào khung nhập liệu.
4. Trình kích hoạt: Chọn **All Pages**.
5. Lưu và bấm **Gửi (Xuất bản)** để áp dụng lên web.

## 4. Cấu hình Hộp thư đa kênh
Sau khi kết nối thành công, bạn hãy truy cập vào **Cài đặt** > **Hộp thư**, chọn Hộp thư Website vừa tạo để thiết lập các tính năng nâng cao thông qua các tab:

- **Cài đặt:** Đổi tên hộp thư, cập nhật ảnh đại diện, đổi tên miền website, bật/tắt tính năng tự động phân công và thiết lập Lời chào mừng.
- **Nhân viên phụ trách:** Chọn các nhân viên hoặc Nhóm được phép xem và trả lời tin nhắn của kênh này.
- **Giờ làm việc:** Đặt lịch làm việc cho kênh. Khách nhắn tin ngoài giờ sẽ tự động nhận được thông báo vắng mặt.
- **CSAT:** Bật tính năng tự động gửi bảng khảo sát mức độ hài lòng (Chấm sao) cho khách hàng sau khi đoạn chat được Đóng.
- **Biểu mẫu trước khi chat (Pre-chat form):** Bật tính năng này nếu bạn muốn bắt buộc người dùng nhập Email/Tên/SĐT trước khi được phép gõ tin nhắn (Thu thập Lead). Khách điền xong, thông tin này sẽ tự động ánh xạ vào mục Liên hệ.
- **Cấu hình:** Đây là nơi lấy lại đoạn mã nhúng (Mã Javascript) để chèn vào mã nguồn website nếu bạn vô tình làm mất ở bước tạo Hộp thư.
- **Cấu hình trợ lý ảo:** Cho phép Trợ lý AI tham gia vào hộp thư này (Chỉ đọc để nháp, hoặc cho phép AI tự động trả lời khách).
- **Thương mại điện tử (E-commerce):** Liên kết hộp thư với một hệ thống cửa hàng (như KiotViet) để đồng bộ tồn kho.
