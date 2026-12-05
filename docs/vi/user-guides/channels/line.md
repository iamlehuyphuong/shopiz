---
title: Hướng dẫn kết nối Line
description: Cấu hình kết nối Line Official Account bằng Messaging API Channel.
---

# Hướng dẫn kết nối Line

Cấu hình kết nối Line Official Account bằng Messaging API Channel.

## 1. Yêu cầu chuẩn bị
Line là ứng dụng nhắn tin số 1 tại Nhật Bản, Đài Loan và Thái Lan. Nếu bạn nhắm tới tập khách hàng ở khu vực này, việc tích hợp Line OA là bắt buộc.

Bạn chỉ cần chuẩn bị một tài khoản Line cá nhân đang quản lý Line Official Account của doanh nghiệp.

## 2. Các bước thiết lập trên Shopiz
Việc kết nối Line được Shopiz hỗ trợ tự động qua giao thức OAuth mà không yêu cầu bạn phải am hiểu về Line Developers Console hay Messaging API.

1. Truy cập **Cài đặt** > **Hộp thư** > **Thêm hộp thư**.
2. Chọn biểu tượng **Line**.
3. Bấm nút **Kết nối tài khoản**.
4. Hệ thống sẽ điều hướng bạn sang trang đăng nhập của Line. Tiến hành đăng nhập bằng tài khoản Line cá nhân.
5. Line sẽ hiển thị danh sách các Official Account mà bạn đang quản lý. Hãy chọn Line OA mà bạn muốn tích hợp.
6. Cửa sổ uỷ quyền sẽ yêu cầu cấp phép cho Shopiz quyền quản lý tin nhắn và thông tin khách hàng. Bấm **Đồng ý**.
7. Quá trình xử lý tự động hoàn tất, bạn sẽ được đưa về lại màn hình Shopiz với thông báo **Đã kết nối**.
8. Hệ thống tự động lấy tên Line OA làm tên Hộp thư.

## 3. Cấu hình Hộp thư (Sau kết nối)
Sau khi kết nối thành công, bạn hãy truy cập vào **Cài đặt** > **Hộp thư**, chọn Hộp thư vừa kết nối để thiết lập các tính năng nâng cao thông qua các tab:

- **Cài đặt:** Đổi tên hộp thư, cập nhật ảnh đại diện, bật/tắt tính năng tự động phân công (Auto-assignment) và thiết lập Lời chào mừng.
- **Nhân viên phụ trách:** Chọn các nhân viên hoặc Nhóm được phép xem và trả lời tin nhắn của kênh này.
- **Giờ làm việc:** Đặt lịch làm việc cho kênh. Khách nhắn tin ngoài giờ sẽ tự động nhận được thông báo vắng mặt.
- **CSAT:** Bật tính năng tự động gửi bảng khảo sát mức độ hài lòng (Chấm sao) cho khách hàng sau khi cuộc hội thoại được đánh dấu Đã giải quyết.
- **Cấu hình trợ lý ảo:** Cho phép Trợ lý AI tham gia vào hộp thư này (Chỉ đọc để nháp, hoặc cho phép AI tự động trả lời khách).
- **Thương mại điện tử (E-commerce):** Liên kết hộp thư này với một cửa hàng cụ thể để đồng bộ đơn hàng chính xác.
