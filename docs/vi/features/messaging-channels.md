---
sidebar_position: 19
title: Kênh giao tiếp
---

# Kênh giao tiếp

## 1. Kênh giao tiếp là gì?
Kênh giao tiếp là tính năng cho phép "cắm" các đường truyền dữ liệu từ các nền tảng mạng xã hội và OTT (Over-The-Top) vào hệ thống Shopiz. Khi kết nối thành công, mọi tin nhắn khách gửi qua các kênh này sẽ được hút thẳng vào màn hình **Hộp thư đa kênh**.

Hiện tại, Shopiz tập trung hỗ trợ kết nối đồng bộ với các nền tảng thiết yếu nhất, bao gồm:
- **Mạng xã hội & Giải trí:** Facebook Page, Instagram, TikTok, TikTok Shop.
- **Ứng dụng chat:** Zalo OA, Zalo Cá nhân, Telegram, Line, WhatsApp.
- **Kênh doanh nghiệp:** Website Live Chat.

Hướng dẫn kết nối chi tiết cho từng kênh:
- [Facebook Page](/docs/user-guides/channels/facebook), [Instagram](/docs/user-guides/channels/instagram), [TikTok](/docs/user-guides/channels/tiktok), [TikTok Shop](/docs/user-guides/channels/tiktok-shop)
- [Zalo OA](/docs/user-guides/channels/zalo-oa), [Zalo Cá nhân](/docs/user-guides/channels/zalo-personal), [Telegram](/docs/user-guides/channels/telegram), [Line](/docs/user-guides/channels/line), [WhatsApp](/docs/user-guides/channels/whatsapp)
- [Website Live Chat](/docs/user-guides/channels/website-live-chat)

Bình luận trên Facebook, Instagram và TikTok cũng đổ về hộp thư. Xem [Quản lý bình luận](/docs/features/comment-management).

## 2. Tại sao tính năng này hữu ích?
- **Đánh chiếm đa nền tảng:** Doanh nghiệp không bị phụ thuộc vào một mỏ vàng duy nhất (Ví dụ Facebook bị sập thì vẫn còn Zalo, Website). Bạn có thể mở rộng phễu hứng khách hàng ở mọi nơi.
- **Tiết kiệm chi phí phần mềm:** Thay vì mua 1 phần mềm quản lý Fanpage, 1 phần mềm quản lý Zalo OA, 1 cục Livechat gắn web, bạn gộp tất cả chi phí đó vào một hệ thống duy nhất là Shopiz.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thêm Kênh Zalo OA
Zalo OA là kênh cực kỳ phổ biến ở Việt Nam.
1. Truy cập **Cài đặt** > **Hộp thư**.
2. Bấm **Thêm hộp thư mới**.
3. Chọn biểu tượng **Zalo**.
4. Hệ thống sẽ chuyển hướng bạn sang trang đăng nhập Zalo của VNG.
5. Đăng nhập bằng tài khoản Zalo cá nhân (đang có quyền quản trị Zalo OA).
6. Tick chọn cái OA bạn muốn kết nối, bấm **Cho phép**.
7. Đặt tên Hộp thư (Ví dụ: `Zalo OA Công Ty Mẹ`).
8. Phân quyền: Bạn muốn toàn bộ nhân viên đều thấy tin nhắn Zalo này, hay chỉ nhóm Team Zalo mới được thấy? (Chọn nhân viên tương ứng). Bấm Hoàn tất.
9. *Lưu ý:* Ngay lúc này, hãy lấy điện thoại nhắn tin thử vào Zalo OA của bạn. Bạn sẽ thấy tin nhắn nổ "Ting" ngay trên hệ thống Shopiz.

### 3.2. Thêm Kênh Website Live Chat
Tạo một ô chat bong bóng nhỏ xíu ở góc dưới website của bạn.
1. Trong mục **Thêm hộp thư**, chọn **Website Channel**.
2. Nhập Domain trang web (VD: `https://mycompany.com`). Tùy chỉnh màu sắc bong bóng (VD: Màu đỏ #FF0000).
3. Bấm **Tạo**.
4. Hệ thống sẽ sinh ra một đoạn mã `<script>`.
5. Bạn gửi đoạn mã đó cho bạn IT nội bộ (hoặc tự dán vào thẻ `<head>` của mã nguồn web). Khung chat sẽ lập tức hiển thị trên web.

### 3.3. Xóa hộp thư
Nếu bạn không kinh doanh trên kênh đó nữa:
1. Vào **Cài đặt > Hộp thư**.
2. Tìm hộp thư cần xóa, bấm biểu tượng **Xóa (Thùng rác)**.
3. *Cảnh báo:* Việc xóa Hộp thư sẽ cắt đứt kết nối và **XÓA SẠCH SẼ TOÀN BỘ** lịch sử chat của kênh đó trên Shopiz. Nếu chỉ muốn tạm thời không nhận tin nhắn, hãy liên hệ Support để hỗ trợ tắt đồng bộ thay vì Xóa trắng dữ liệu.

## 4. Thực tiễn áp dụng
**Kịch bản Điều phối kênh chuyên biệt:**
Doanh nghiệp có 2 thương hiệu: Thương hiệu A (bán lẻ đồ GenZ) và Thương hiệu B (Bán sỉ cho đại lý).
1. Quản lý kết nối Fanpage A (bán lẻ) và Zalo OA B (Bán sỉ) vào Shopiz.
2. Quản lý vào menu **Hộp thư**, cấu hình cho Fanpage A: Chỉ cho phép Team Bán Lẻ nhìn thấy.
3. Quản lý cấu hình Zalo OA B: Chỉ cho phép Team Bán Sỉ nhìn thấy.
4. Mặc dù công ty dùng chung một tài khoản phần mềm Shopiz, nhưng nhân viên Team bán lẻ đăng nhập vào chỉ thấy tin nhắn Facebook chốt đơn áo thun, hoàn toàn không dòm ngó được các hợp đồng bán sỉ tiền tỷ của Team kia trên Zalo. Dữ liệu được bảo mật vách ngăn tuyệt đối.
