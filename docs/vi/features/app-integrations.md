---
sidebar_position: 20
title: Tích hợp ứng dụng
---

# Tích hợp ứng dụng

## 1. Tích hợp ứng dụng là gì?
Nếu "Kênh giao tiếp" là kết nối để nhắn tin, thì Tích hợp ứng dụng (App Integrations & Webhooks) là kết nối để truyền "Dữ liệu nghiệp vụ". Shopiz cho phép kết nối chéo với các phần mềm quản trị khác hoặc các nền tảng Thương mại điện tử để hai bên trao đổi thông tin tự động.

Hệ thống hiện đang hỗ trợ kết nối trực tiếp với các hệ sinh thái ứng dụng sau:

- **Thương mại điện tử (TikTok Shop, Shopify, WooCommerce):** Đồng bộ tự động toàn bộ danh mục sản phẩm, biến thể (màu sắc, kích thước) và trạng thái đơn hàng. Nhân viên có thể tạo đơn hàng, tra cứu mã vận đơn trực tiếp trong khung chat mà không cần mở tab trình duyệt khác.
- **Phần mềm Quản lý Bán hàng (Kiotviet):** Liên kết sâu với các nền tảng quản lý kho bãi phổ biến nhất Việt Nam, giúp đối soát số lượng tồn kho theo thời gian thực để tránh tình trạng chốt đơn ảo.
- **Tổng đài (OMICall):** Gọi điện cho khách bằng một cú bấm trên hồ sơ liên hệ, tự động lưu thời lượng và file ghi âm cuộc gọi vào hội thoại. Xem [Hướng dẫn tích hợp OMICall](/docs/user-guides/integrations/omicall).
- **Lịch hẹn (Google Calendar, Calendly):** Cho Trợ lý AI xem lịch trống và đặt lịch hẹn với khách. Xem [Hướng dẫn tích hợp Google Calendar](/docs/user-guides/integrations/google-calendar).
- **Cổng thanh toán (SePay, PayOS, Tingee):** Gửi mã QR thanh toán trong khung chat và tự xác nhận khi tiền về. Xem [Thanh toán QR trong hội thoại](/docs/features/payments).
- **Ứng dụng Giao tiếp Nội bộ:** Gửi cảnh báo (alert) tự động từ Shopiz sang các kênh Slack của công ty. Thường dùng để báo động cho Ban Giám đốc khi có khiếu nại khẩn cấp hoặc khi chốt được hợp đồng lớn.
- **Quản trị Dự án & Công việc (Linear, Notion):** Cho phép nhân viên CSKH tạo nhanh thẻ công việc hoặc báo cáo lỗi đẩy trực tiếp từ một đoạn chat của khách sang hệ thống làm việc của đội Kỹ thuật và Sản phẩm.
- **Công cụ Tùy biến (Webhooks & Dashboard Apps):** Cung cấp cổng mở cho đội ngũ IT của doanh nghiệp. Webhooks giúp bắn dữ liệu từ Shopiz sang các phần mềm ERP tự xây. Dashboard Apps cho phép nhúng trực tiếp giao diện một website khác vào thanh công cụ của Shopiz.

## 2. Tại sao tính năng này hữu ích?
- **Phá bỏ hiệu ứng Silo (Ốc đảo dữ liệu):** Dữ liệu công ty thường bị phân mảnh (Sale thì xài Shopiz để chat, IT thì xài Linear để quản lý lỗi, Kho thì xài Shopify). App Integrations giúp "khoan thủng" các vách ngăn này.
- **Biến Shopiz thành Trung tâm điều khiển:** Khi kết nối Shopify/TikTok Shop, toàn bộ kho hàng sẽ tự động chảy về Shopiz. Bạn có thể tra cứu tồn kho, lên đơn, hủy đơn trực tiếp trên Shopiz mà kết quả vẫn đồng bộ ngược lại lên sàn.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Cài đặt Tích hợp Phần mềm bán hàng
1. Truy cập **Cài đặt** > **Tích hợp**.
2. Tìm thẻ ứng dụng **KiotViet**, bấm **Cài đặt**.
3. Bấm **Kết nối tài khoản**. Một hộp thoại sẽ hiện ra yêu cầu nhập thông tin cấu hình.
4. Tại hộp thoại này, bạn cần nhập 3 trường thông tin được cấp từ hệ thống KiotViet của bạn:
   - **Client ID** (Mã xác thực ứng dụng)
   - **Client Secret** (Khóa bảo mật ứng dụng)
   - **Gian hàng** (Tên gian hàng trên KiotViet)
5. Bấm xác nhận kết nối. Shopiz sẽ mất một vài phút để đồng bộ toàn bộ danh mục Sản phẩm và số lượng Tồn kho từ KiotViet về tính năng [Đơn hàng & Sản phẩm](/docs/features/orders-products).

### 3.2. Cấu hình Webhooks (Cho kỹ thuật viên)
Webhook giống như một người đưa thư. Mỗi khi có việc xảy ra ở Shopiz, người đưa thư này sẽ chạy sang gõ cửa phần mềm khác báo tin.
1. Truy cập **Cài đặt** > **Tích hợp** > **Webhooks**.
2. Bấm **Thêm Webhook**.
3. Điền URL nhận dữ liệu do đội ngũ IT của bạn cung cấp.
4. Chọn các **Sự kiện** bạn muốn nhận. Ví dụ: Tick chọn `conversation_created` (Khi có chat mới) và `contact_updated` (Khi khách đổi số điện thoại).
5. Bấm **Lưu**. Kể từ giờ, nếu có khách tạo chat mới, hệ thống nội bộ của bạn sẽ lập tức nhận được lệnh.

### 3.3. Xóa hoặc Tạm ngưng tích hợp
1. Vào màn hình Tích hợp ứng dụng.
2. Bấm nút bánh răng **Cấu hình** ở ứng dụng đang kết nối (VD: KiotViet).
3. Bấm nút **Ngắt kết nối**. Mọi luồng dữ liệu đồng bộ Sản phẩm/Đơn hàng sẽ ngay lập tức bị cắt đứt. Tuy nhiên, các Đơn hàng đã tạo trước đó trên hệ thống vẫn được lưu trữ bình thường.

## 4. Thực tiễn áp dụng
**Kịch bản Báo động khiếu nại siêu tốc qua Slack:**
1. Giám đốc không thường xuyên mở Shopiz, chỉ mở app chat nội bộ của công ty.
2. Đội IT tạo một **Webhook** trên Shopiz, bắt sự kiện: `conversation_updated`.
3. Quản lý cấu hình **Automations (Tự động hóa)** trên Shopiz: *"Nếu hội thoại được gắn nhãn KHIẾU NẠI_GẤP, thì cập nhật trạng thái cuộc hội thoại"*.
4. **Quy trình hoạt động:** Khách hàng chửi mắng trên Zalo -> Nhân viên Shopiz hoảng quá gắn nhãn `KHIẾU NẠI_GẤP` -> Automation chạy -> Kích hoạt Webhook -> Webhook bắn một tin nhắn cảnh báo đỏ chót thẳng vào nhóm chat Slack nội bộ của Ban Giám Đốc: *"[ALERT] Có ca khiếu nại căng thẳng từ khách Nguyễn Văn A, yêu cầu Giám đốc xử lý ngay. Link ca chat: xxx"*.
5. Giám đốc đang đi cafe mở điện thoại xem Slack, bấm link nhảy thẳng vào Shopiz giải quyết vấn đề trong vòng 3 phút. Sự cố được dập tắt hoàn hảo nhờ Tích hợp ứng dụng.
