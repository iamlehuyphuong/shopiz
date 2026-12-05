---
sidebar_position: 13
title: Thanh toán QR trong hội thoại
description: Kết nối SePay, PayOS hoặc Tingee để gửi link và mã QR thanh toán cho khách ngay trong khung chat, tự động xác nhận khi tiền về.
---

# Thanh toán QR trong hội thoại

## 1. Tính năng này là gì?
Sau khi lên đơn cho khách trong khung chat, Shopiz có thể gửi ngay một **link thanh toán kèm mã QR**. Khách quét mã, chuyển khoản, và hệ thống **tự động đánh dấu đơn đã thanh toán** khi cổng thanh toán báo tiền về. Nhân viên không cần kiểm tra tài khoản ngân hàng hay hỏi khách gửi ảnh chuyển khoản.

Shopiz hỗ trợ ba cổng thanh toán phổ biến tại Việt Nam:
- **SePay:** Khách quét QR và chuyển khoản. SePay phát hiện biến động số dư và báo về Shopiz.
- **PayOS:** Miễn phí khởi tạo và giao dịch, hỗ trợ cá nhân và doanh nghiệp.
- **Tingee:** Tạo mã VietQR tĩnh theo số tài khoản ngân hàng của bạn, nhận biến động số dư qua webhook.

## 2. Tại sao tính năng này hữu ích?
- **Chốt đơn một mạch:** Khách không phải rời khung chat để tìm số tài khoản. Đơn vừa xác nhận là mã QR đã tới.
- **Không đối soát tay:** Mỗi đơn có một mã giao dịch riêng. Tiền về đúng mã là đơn tự chuyển sang **Đã thanh toán**.
- **AI tự xử lý:** Nếu hộp thư đang bật Trợ lý AI, AI có thể tạo link thanh toán, kiểm tra trạng thái và nhắn lại cho khách khi tiền về.

## 3. Hướng dẫn thiết lập

### 3.1. Kết nối cổng thanh toán
1. Vào **Bán hàng** > **Cài đặt bán hàng** > tab **Cổng thanh toán**.
2. Chọn cổng bạn muốn dùng và bấm **Kết nối**.
3. Nhập thông tin do cổng thanh toán cấp:
   - **PayOS:** Mã đối tác (Client ID), API Key, Checksum Key. Lấy tại trang quản trị PayOS, mục kênh thanh toán.
   - **SePay:** Mã công ty (dạng `SP-LIVE-XXXXXXXX`) và Secret Key. Lấy tại SePay, mục Cổng thanh toán.
   - **Tingee:** Mã đối tác (Client ID), Mã bí mật (Secret Token), Mã ngân hàng (Bank BIN) và Số tài khoản nhận tiền. Lấy tại Tingee Portal.
4. Bấm **Xác nhận**. Cổng vừa kết nối hiện trạng thái đang hoạt động.
5. Chọn một cổng làm **mặc định**. Đơn hàng mới sẽ dùng cổng này nếu nhân viên không chọn khác.

### 3.2. Khai báo Webhook ở phía cổng thanh toán
Để Shopiz nhận được thông báo tiền về, bạn cần dán **Webhook URL** mà Shopiz hiển thị trong màn hình cấu hình cổng vào trang quản trị của cổng thanh toán. URL có dạng:

```
https://<ten-mien-shopiz>/api/v1/webhooks/sales_payments/<cong-thanh-toan>/<ma-tai-khoan>
```

- **SePay:** Vào Webhooks, thêm webhook mới, chọn kiểu xác thực **API Key** và nhập đúng Secret Key đã khai báo trong Shopiz.
- **Tingee:** Vào Tingee Portal, cấu hình Webhook và chọn kiểu chứng thực **API Credentials**.
- **PayOS:** Vào kênh thanh toán, mục Webhook, dán URL và bấm kiểm tra.

Shopiz kiểm tra chữ ký của từng webhook. Webhook sai chữ ký bị từ chối và không ảnh hưởng tới đơn hàng.

### 3.3. Gửi QR thanh toán cho khách
1. Trong khung chat, tạo đơn hàng ở cột bên phải (xem [Đơn hàng và sản phẩm](/docs/features/orders-products)).
2. Ở mục **Phương thức thanh toán**, chọn SePay, PayOS hoặc Tingee.
3. Chuyển trạng thái đơn sang **Đã xác nhận**.
4. Shopiz tự tạo link thanh toán và gửi vào hội thoại một tin nhắn kèm link. Với Tingee, tin nhắn có thêm **ảnh mã QR** để khách quét trực tiếp.
5. Khi tiền về, đơn chuyển sang **Đã thanh toán** và khách nhận được tin cảm ơn tự động. Nếu Trợ lý AI đang trực hội thoại, AI sẽ tự soạn lời phản hồi phù hợp ngữ cảnh.

> [!NOTE]
> Link thanh toán có hiệu lực **15 phút**. Quá thời gian mà chưa nhận được tiền, đơn chuyển sang trạng thái thanh toán **Hết hạn**. Nhân viên có thể đổi lại phương thức hoặc xác nhận đơn một lần nữa để tạo link mới.

### 3.4. Trạng thái thanh toán của đơn
- **Chưa thanh toán:** Đơn mới hoặc đã gửi link nhưng chưa nhận tiền.
- **Đã thanh toán:** Cổng thanh toán đã báo tiền về đúng mã giao dịch.
- **Thất bại / Hết hạn:** Giao dịch bị từ chối hoặc quá 15 phút.
- **Hoàn tiền một phần:** Đặt tay khi bạn hoàn lại một phần cho khách.

Nếu khách chuyển khoản nhưng sửa mất nội dung giao dịch, Shopiz vẫn cố gắng khớp theo **số tiền** với đơn chưa thanh toán cùng cổng được tạo trong 3 giờ gần nhất.

## 4. Thực tiễn áp dụng
**Kịch bản chốt đơn lúc 23h không cần nhân viên:**
1. Khách nhắn Zalo: *"Lấy cho mình 2 hộp loại 500g nhé"*.
2. Trợ lý AI tra sản phẩm, tạo đơn nháp, hỏi lại địa chỉ và xác nhận đơn.
3. Đơn xác nhận xong, Shopiz gửi mã QR SePay vào hội thoại.
4. Khách quét mã, chuyển khoản. SePay báo về, đơn chuyển **Đã thanh toán**.
5. AI nhắn: *"Dạ bên em đã nhận được thanh toán cho đơn #1024, sáng mai hàng sẽ được đóng gói gửi anh nhé."* Toàn bộ quá trình diễn ra khi cửa hàng đã đóng cửa.
