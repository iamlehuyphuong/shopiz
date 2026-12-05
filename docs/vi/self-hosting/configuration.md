---
sidebar_position: 2
title: Cấu hình hệ thống
description: Khai báo khoá ứng dụng Zalo OA, Zalo cá nhân, TikTok, TikTok Shop, Facebook, Google và OpenAI cho bản Shopiz tự triển khai.
---

# Cấu hình hệ thống

Bản tự triển khai cần các khoá ứng dụng của từng nền tảng trước khi người dùng có thể kết nối kênh. Phần lớn khoá được khai báo trong **Super Admin**, không cần sửa file `.env` hay khởi động lại máy chủ.

## 1. Vào Super Admin
1. Truy cập `https://<ten-mien-shopiz>/super_admin` và đăng nhập bằng tài khoản quản trị hệ thống.
2. Mở **Settings**. Mỗi tính năng có biểu tượng cấu hình riêng. Bấm vào để mở trang khai báo khoá.

Trong các mục bên dưới, `<ten-mien-shopiz>` là giá trị `FRONTEND_URL` của bạn.

## 2. Zalo OA
1. Tạo ứng dụng tại [developers.zalo.me](https://developers.zalo.me) và liên kết với Zalo OA.
2. Trong phần đăng nhập của ứng dụng, khai báo **Callback URL**:

```
https://<ten-mien-shopiz>/zalo/callback
```

3. Trong phần Webhook của ứng dụng, khai báo URL nhận sự kiện và bật các sự kiện tin nhắn, theo dõi, phản ứng:

```
https://<ten-mien-shopiz>/webhooks/zalo
```

4. Trong Super Admin, mục Zalo, nhập **Zalo App ID**, **Zalo App Secret** và **Zalo OA Secret Key** (khoá dùng để xác thực chữ ký webhook).

## 3. Zalo cá nhân
Kênh Zalo cá nhân cần một **dịch vụ cầu nối (bridge)** viết bằng Node.js, dựa trên thư viện mã nguồn mở [`zca-js`](https://github.com/RFS-ADRENO/zca-js). Dịch vụ này giữ phiên đăng nhập Zalo Web, nhận và gửi tin thay cho Shopiz. Bridge **không nằm trong kho mã Shopiz**, bạn cần tự triển khai riêng.

1. Triển khai bridge trên một máy chủ có địa chỉ HTTPS.
2. Trong Super Admin, mục Zalo cá nhân, nhập:
   - **Zalo Personal API URL:** Địa chỉ gốc của bridge.
   - **Zalo Personal API Key:** Khoá Shopiz dùng khi gọi bridge.
   - **Zalo Personal Secret Key:** Khoá dùng để xác thực chữ ký webhook bridge gửi về.
3. Khi người dùng kết nối một tài khoản Zalo cá nhân, Shopiz tự đăng ký webhook trên bridge trỏ về:

```
https://<ten-mien-shopiz>/webhooks/zalo_personal
```

> [!WARNING]
> Đây là tích hợp **không chính thức**. Zalo có thể khoá hoặc hạn chế tài khoản cá nhân dùng cách kết nối này. Hãy thông báo rủi ro cho người dùng trước khi bật kênh.

## 4. TikTok và TikTok Shop
**TikTok (tin nhắn và bình luận):** Tạo ứng dụng trên TikTok for Business Developers, khai báo:

```
Redirect URL: https://<ten-mien-shopiz>/tiktok/callback
Webhook URL:  https://<ten-mien-shopiz>/webhooks/tiktok
```

Sau đó nhập **TikTok App ID** và **TikTok App Secret** trong Super Admin, mục TikTok.

**TikTok Shop:** Tạo ứng dụng trên TikTok Shop Partner Center, khai báo:

```
Redirect URL: https://<ten-mien-shopiz>/tiktok_shop/callback
Webhook URL:  https://<ten-mien-shopiz>/webhooks/tiktok_shop
```

Sau đó nhập **TikTok Shop App ID**, **App Key** và **App Secret** trong Super Admin, mục TikTok Shop.

## 5. Facebook, Instagram và WhatsApp
Các kênh này dùng chung cấu hình với Chatwoot. Nhập App ID, App Secret và Verify Token trong Super Admin, mục Facebook / Instagram / WhatsApp, và khai báo webhook theo [tài liệu cấu hình của Chatwoot](https://www.chatwoot.com/docs/self-hosted/configuration/environment-variables).

## 6. Google (đăng nhập và Google Calendar)
1. Tạo OAuth Client loại Web application trên Google Cloud Console và bật Google Calendar API.
2. Thêm Authorized redirect URI:

```
https://<ten-mien-shopiz>/google_calendar/callback
```

3. Nhập **Google OAuth Client ID** và **Client Secret** trong Super Admin, mục Google.

## 7. Trợ lý AI
Trong Super Admin, mục Captain, nhập **OpenAI API Key** và chọn model. Nếu dùng nhà cung cấp tương thích OpenAI, điền thêm endpoint.

Mỗi tài khoản cũng có thể dùng khoá OpenAI riêng trong **Cài đặt** > **Tích hợp** > **OpenAI**. Khi đó AI của tài khoản đó dùng khoá riêng thay cho khoá hệ thống.

## 8. Cổng thanh toán
Có hai loại cấu hình thanh toán khác nhau:
- **Thanh toán đơn hàng của khách (QR trong hội thoại):** Mỗi tài khoản tự kết nối SePay, PayOS hoặc Tingee trong **Bán hàng** > **Cài đặt bán hàng** > **Cổng thanh toán**. Quản trị hệ thống không cần làm gì. Xem [Thanh toán QR trong hội thoại](/docs/features/payments).
- **Thu phí gói dịch vụ Shopiz:** Chỉ cần nếu bạn bán Shopiz cho khách hàng khác. Khai báo PayOS hoặc SePay trong Super Admin, mục PayOS / SePay / Payment.

## 9. Bật tắt kênh và tích hợp
Trong Super Admin, mục **Channels** và **Integrations**, bạn có thể đặt trạng thái từng kênh hoặc tích hợp thành Published, Beta, Coming Soon, Draft hoặc Deprecated để ẩn những tính năng chưa cấu hình khỏi người dùng.

## 10. Biến môi trường khác
File `.env.example` trong kho mã liệt kê toàn bộ biến môi trường kèm mô tả, ví dụ lưu trữ tệp trên S3, máy chủ gửi email (SMTP), giám sát lỗi. Danh sách đầy đủ và giải thích chi tiết xem tại [tài liệu biến môi trường của Chatwoot](https://www.chatwoot.com/docs/self-hosted/configuration/environment-variables), áp dụng nguyên vẹn cho Shopiz.
