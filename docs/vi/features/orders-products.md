---
sidebar_position: 12
title: Đơn hàng và sản phẩm
---

# Đơn hàng và sản phẩm

## 1. Đơn hàng & Sản phẩm là gì?
Đây là trái tim của hệ sinh thái Bán hàng trên Shopiz. Khác với các phần mềm chat truyền thống buộc bạn phải sử dụng một trình duyệt mở phần mềm quản lý kho, Shopiz tích hợp thẳng một Mini-CRM Bán hàng ngay trên cột bên phải của màn hình trò chuyện. Nó bao gồm Danh mục Sản phẩm và Trình tạo/Quản lý Đơn hàng.

## 2. Tại sao tính năng này hữu ích?
- **Chốt đơn thần tốc (Không chuyển Tab):** Tư vấn viên có thể tìm sản phẩm, báo giá, thêm vào giỏ và tạo đơn hàng gửi cho khách ngay trên cùng một màn hình mà không cần rời mắt khỏi luồng chat. Tốc độ chốt đơn tăng gấp 3 lần.
- **Ngăn chặn rớt đơn:** Mỗi giây bắt khách hàng phải đợi nhân viên "check kho trên hệ thống" là một giây khách hàng có thể đổi ý. Thao tác ngay trong chat giúp giữ nhiệt cảm xúc mua hàng.
- **Lịch sử mua sắm minh bạch:** Mỗi khi khách cũ nhắn tin, lịch sử các đơn hàng họ từng mua trong quá khứ đều hiển thị rõ ràng, giúp nhân viên biết cách Upsell (bán thêm) hoặc thực hiện thao tác bảo hành nhanh gọn.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Đồng bộ / Thêm Sản phẩm
Hệ thống lấy nguồn sản phẩm từ đâu?
- **Đồng bộ tự động:** Nếu bạn tích hợp các kênh TMĐT (Như TikTok Shop, Shopify), Shopiz sẽ tự động kéo (pull) toàn bộ danh mục sản phẩm từ sàn về hệ thống, bao gồm cả biến thể (Size, Màu) và giá cả. (Xem [Tích hợp ứng dụng](/docs/features/app-integrations) và [Hướng dẫn kết nối TikTok Shop](/docs/user-guides/channels/tiktok-shop)).
- **Thêm thủ công:** Nếu bạn bán hàng Offline hoặc trên Facebook, Quản lý có thể thêm sản phẩm thủ công. 
  1. Vào menu **Sản phẩm**.
  2. Bấm **Thêm sản phẩm**. Điền Tên, Mã SKU, Giá bán, Hình ảnh.
  3. Bấm **Lưu**.

- **Nhập từ Excel:** Trong **Bán hàng** > **Cửa hàng**, bấm **Nhập dữ liệu** và tải lên file Excel/CSV. Mỗi dòng là một biến thể, các dòng có cùng **Tên sản phẩm** được gộp thành một sản phẩm. Các cột hỗ trợ gồm tên, giá, SKU, mã vạch, loại, danh mục, thương hiệu, và với biến thể là tên, SKU, mã vạch, giá, màu, size, kích thước.
- **Xuất ra Excel:** Bấm **Xuất dữ liệu** để tải toàn bộ danh mục. Nếu tài khoản đã cấu hình [Gmail riêng](/docs/user-guides/integrations/gmail-notifications), file được gửi qua email khi xử lý xong.
- **Kéo sản phẩm từ phần mềm bán hàng:** Bấm **Đồng bộ dữ liệu** và chọn nền tảng đã kết nối (KiotViet, Shopify, WooCommerce, TikTok Shop...). Bộ lọc nguồn giúp xem riêng sản phẩm của từng nền tảng.

### 3.2. Tạo Đơn hàng mới
Khi khách hàng nhắn: *"Cho mình 1 áo Hoodie đen Size M nhé"*.
1. Nhân viên nhìn sang cột Right Sidebar, kéo xuống phần **Sản phẩm**.
2. Gõ chữ `Hoodie` vào thanh tìm kiếm. Hình ảnh và giá áo hiện ra.
3. Bấm biểu tượng **Giỏ hàng (+)** để đưa sản phẩm vào Đơn hàng nháp. Cửa sổ "Tạo đơn hàng" sẽ trượt ra.
4. Trong cửa sổ tạo đơn, chọn Biến thể `Đen`, `Size M`. Tăng số lượng nếu cần.
5. (Hệ thống tự động điền Tên, SĐT, Địa chỉ của khách nếu đã có sẵn trong hồ sơ CRM). Nhân viên chỉ cần kiểm tra lại.
6. Bấm **Tạo đơn hàng**.

### 3.3. Đẩy đơn sang phần mềm bán hàng
Nếu hộp thư được liên kết với một phần mềm bán hàng (tab **Thương mại điện tử** của hộp thư), đơn nháp có thể được **đẩy** sang KiotViet, Shopify, WooCommerce và các nền tảng khác. Khi đẩy thành công, đơn nhận mã đơn của nền tảng, chuyển sang **Đã xác nhận**, và một ghi chú hoạt động được thêm vào hội thoại. Đơn TikTok Shop chỉ đồng bộ về, không đẩy được.

### 3.4. Thanh toán
Chọn **Phương thức thanh toán** là COD, Chuyển khoản, hoặc một cổng thanh toán đã kết nối (SePay, PayOS, Tingee). Với cổng thanh toán, Shopiz tự gửi link và mã QR cho khách khi đơn được xác nhận. Xem [Thanh toán QR trong hội thoại](/docs/features/payments).

### 3.5. Quản lý trạng thái Đơn hàng
Sau khi đơn hàng được tạo, nó sẽ nằm trong phần **Đơn hàng** của khách đó.
1. Bấm vào chi tiết đơn hàng để cập nhật trạng thái: `Nháp`, `Đã xác nhận`, `Đang xử lý`, `Đang giao`, `Đã giao`, `Đã hủy`, `Hoàn trả`. Bạn cũng có thể nhập đơn vị vận chuyển và mã vận đơn.
2. Mỗi khi đơn đổi trạng thái, Shopiz tự gửi tin thông báo cho khách qua đúng kênh khách đang chat. Nội dung được soạn trong tab **Thương mại điện tử** của hộp thư. Với Zalo OA và WhatsApp, bạn có thể gửi bằng mẫu tin chính thức. Xem [Mẫu tin Zalo OA và thông báo đơn hàng](/docs/user-guides/channels/zalo-oa-templates).
3. Toàn bộ đơn hàng của tài khoản được tổng hợp tại **Bán hàng** > **Đơn hàng**, và số liệu doanh thu tại **Bán hàng** > **Tổng quan**.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý Đổi Trả Xuyên Màn Hình:**
1. Khách hàng B nhắn tin phàn nàn: *"Shop ơi, váy mình nhận được bị chật, mình muốn đổi size L"*.
2. Nhân viên mở đoạn chat. Nhìn ngay sang cột bên phải, thấy lịch sử **Đơn hàng** của B có 1 đơn `Váy hoa nhí - Size M` mua cách đây 2 ngày.
3. Nhân viên đối chiếu và xác nhận đúng hàng của Shop mình bán, liền phản hồi: *"Dạ em thấy đơn Váy Size M của chị rồi ạ. Em làm thủ tục đổi sang Size L cho mình nhé"*.
4. Nhân viên bấm vào Đơn hàng cũ, chọn **Sửa** hoặc tạo Đơn Đổi Trả mới, chọn sản phẩm `Váy hoa nhí - Size L` và ghi chú *Đổi trả*.
5. Toàn bộ quá trình đối soát và xử lý khiếu nại diễn ra trong chưa đầy 30 giây, khiến khách hàng cực kỳ hài lòng vì sự chuyên nghiệp.
