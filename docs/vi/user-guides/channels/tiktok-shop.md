---
title: Hướng dẫn kết nối TikTok Shop
description: Kết nối gian hàng TikTok Shop để trả lời tin nhắn người mua, đồng bộ đơn hàng và sản phẩm từ sàn về Shopiz.
---

# Hướng dẫn kết nối TikTok Shop

Kết nối gian hàng TikTok Shop để trả lời tin nhắn người mua, đồng bộ đơn hàng và sản phẩm từ sàn về Shopiz.

## 1. TikTok Shop khác gì kênh TikTok?
- **Kênh TikTok** nhận tin nhắn trực tiếp (DM) và bình luận trên video của tài khoản TikTok. Xem [Hướng dẫn kết nối TikTok](/docs/user-guides/channels/tiktok).
- **Kênh TikTok Shop** nhận tin nhắn mà **người mua** gửi cho gian hàng trong khung chat của TikTok Shop, đồng thời kéo **đơn hàng** và **sản phẩm** của gian hàng về Shopiz.

Nếu bạn vừa có tài khoản TikTok vừa có gian hàng TikTok Shop, hãy kết nối cả hai kênh.

## 2. Yêu cầu chuẩn bị
- Tài khoản TikTok Shop Seller Center đang hoạt động và bạn có quyền chủ shop (hoặc quyền uỷ quyền ứng dụng).
- Với bản tự triển khai (self-hosted), quản trị viên hệ thống cần khai báo **TikTok Shop App ID, App Key, App Secret** trong Super Admin trước. Xem [Cấu hình hệ thống](/docs/self-hosting/configuration).

## 3. Các bước kết nối
1. Truy cập **Cài đặt** > **Hộp thư** > **Thêm hộp thư**.
2. Chọn biểu tượng **TikTok Shop**.
3. Bấm **Kết nối Tiktok Shop**. Trình duyệt chuyển sang trang uỷ quyền của TikTok Shop.
4. Đăng nhập Seller Center, chọn gian hàng muốn kết nối và bấm **Authorize**.
5. TikTok Shop đưa bạn quay lại Shopiz. Tên hộp thư được điền sẵn theo tên gian hàng, bạn có thể đổi lại.
6. Chọn nhân viên hoặc đội nhóm phụ trách hộp thư và bấm **Hoàn tất**.

Ngay sau khi kết nối, Shopiz tự động tải lịch sử các hội thoại gần nhất của gian hàng về để nhân viên có ngữ cảnh khi trả lời.

## 4. Những gì được đồng bộ
- **Tin nhắn:** Tin nhắn văn bản và hình ảnh hai chiều. Khi bạn gửi một tin có cả ảnh và chữ, Shopiz gửi ảnh trước rồi gửi phần chữ.
- **Đơn hàng:** Vào **Bán hàng** > **Đơn hàng** > **Đồng bộ dữ liệu**, chọn nền tảng TikTok Shop và khoảng thời gian để tải đơn về. Đơn hàng TikTok Shop chỉ được **đồng bộ về**, bạn không thể tạo hoặc chỉnh sửa đơn TikTok Shop từ Shopiz vì sàn không cho phép.
- **Sản phẩm:** Vào **Bán hàng** > **Cửa hàng** > **Đồng bộ dữ liệu** và chọn TikTok Shop. Sản phẩm kéo về được gắn nguồn `tiktok_shop` để lọc riêng.
- **Hộp thư gắn với sàn:** Trong tab **Thương mại điện tử** của hộp thư TikTok Shop, nền tảng bán hàng được cố định là TikTok Shop và không thể đổi sang phần mềm khác.

## 5. Khi kết nối bị gián đoạn
Token truy cập được Shopiz tự động gia hạn. Nếu gian hàng thu hồi quyền hoặc token hết hạn hoàn toàn, hộp thư sẽ hiện nút **Kết nối lại**. Bấm vào và lặp lại bước uỷ quyền để khôi phục.

> [!NOTE]
> TikTok Shop giới hạn tần suất gọi API. Việc tải lịch sử hội thoại lần đầu có thể mất vài phút với gian hàng có nhiều khách.
