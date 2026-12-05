---
title: Hướng dẫn kết nối Zalo OA
description: Cấu hình liên kết Zalo Doanh nghiệp thông qua OpenAPI để quản lý tin nhắn CSKH.
---

# Hướng dẫn kết nối Zalo OA

Cấu hình liên kết Zalo Doanh nghiệp thông qua OpenAPI để quản lý tin nhắn CSKH.

## 1. Yêu cầu chuẩn bị
- Zalo OA của bạn phải là tài khoản đã được xác thực (Tích vàng) và đang ở trạng thái Hoạt động.
- Bạn cần có quyền Quản trị viên của Zalo OA đó.
## 2. Các bước thiết lập trên Shopiz
Với cơ chế OAuth tích hợp sẵn của Shopiz, việc kết nối Zalo OA diễn ra hoàn toàn tự động chỉ với vài cú click chuột. Bạn không cần phải tạo ứng dụng trên Zalo Developers.

1. Truy cập **Cài đặt** > **Hộp thư** > **Thêm hộp thư**.
2. Chọn biểu tượng **Zalo OA**.
3. Bấm **Kết nối tài khoản**.
4. Trình duyệt sẽ tự động chuyển hướng bạn sang trang đăng nhập của Zalo.
5. Đăng nhập vào tài khoản Zalo cá nhân đang có quyền Admin của Zalo OA.
6. Một danh sách các Zalo OA của bạn sẽ hiện ra. Chọn OA bạn muốn kết nối với Shopiz.
7. Tick chọn ô "Đồng ý cấp quyền truy cập thông tin...".
8. Bấm **Cho phép**.
9. Trình duyệt tự động điều hướng quay lại Shopiz với thông báo kết nối thành công. 
10. Hệ thống sẽ tự động đặt tên Hộp thư dựa trên tên Zalo OA của bạn. Bạn tiến hành thêm nhân viên/đội nhóm phụ trách Hộp thư này.

## 3. Cấu hình Hộp thư (Sau kết nối)
Sau khi kết nối thành công, bạn hãy truy cập vào **Cài đặt** > **Hộp thư**, chọn Hộp thư vừa kết nối để thiết lập các tính năng nâng cao thông qua các tab:

- **Cài đặt:** Đổi tên hộp thư, cập nhật ảnh đại diện, bật/tắt tính năng tự động phân công (Auto-assignment) và thiết lập Lời chào mừng.
- **Nhân viên phụ trách:** Chọn các nhân viên hoặc Nhóm được phép xem và trả lời tin nhắn của kênh này.
- **Giờ làm việc:** Đặt lịch làm việc cho kênh. Khách nhắn tin ngoài giờ sẽ tự động nhận được thông báo vắng mặt.
- **CSAT:** Bật tính năng tự động gửi bảng khảo sát mức độ hài lòng (Chấm sao) cho khách hàng sau khi cuộc hội thoại được đánh dấu Đã giải quyết.
- **Cấu hình trợ lý ảo:** Cho phép Trợ lý AI tham gia vào hộp thư này (Chỉ đọc để nháp, hoặc cho phép AI tự động trả lời khách).
- **Mẫu tin nhắn:** Soạn mẫu tin giao dịch và truyền thông Zalo OA. Xem [Mẫu tin Zalo OA và thông báo đơn hàng](/docs/user-guides/channels/zalo-oa-templates).
- **Thương mại điện tử (E-commerce):** Liên kết hộp thư này với một cửa hàng cụ thể và chọn mẫu tin tự động gửi khi đơn hàng đổi trạng thái.

> [!WARNING]
> **Đồng bộ ban đầu:** Ngay sau khi kết nối, Shopiz tự tải các hội thoại gần đây và danh sách người quan tâm OA về hệ thống.
>
> **Giới hạn API Zalo:** Zalo OA có quy định về hạn mức tin nhắn miễn phí và tính phí. Nếu OA của bạn hết tiền trong tài khoản ZCA, Shopiz sẽ thông báo lỗi không thể gửi tin nhắn. Vui lòng đảm bảo Zalo OA của doanh nghiệp luôn đủ số dư.
