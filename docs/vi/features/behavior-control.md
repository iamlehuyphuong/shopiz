---
sidebar_position: 15
title: Kiểm soát hành vi AI
---

# Kiểm soát hành vi AI

## 1. Kiểm soát hành vi là gì?
Kiểm soát hành vi là bộ công cụ giúp bạn uốn nắn "tính cách" của Trợ lý AI. Nó bao gồm 2 thành phần chính:
- **Văn phong:** Định nghĩa cách AI xưng hô, tông giọng (Nghiêm túc, Hài hước, Lễ phép) và phong thái làm việc.
- **Rào cản an toàn:** Các quy tắc "Tử huyệt" mang tính răn đe, bắt buộc AI không được vi phạm (VD: Không bao giờ được cãi khách hàng, Không tư vấn sản phẩm của đối thủ).

## 2. Tại sao tính năng này hữu ích?
- **Đồng bộ hóa Thương hiệu:** Một shop bán mỹ phẩm tuổi teen sẽ cần AI xưng "Mình - Cậu" thả tim nhiều; trong khi một công ty Luật cần AI xưng "Tôi - Quý khách" vô cùng chuẩn mực. Văn phong giúp AI biến hình khớp với thương hiệu của bạn.
- **Phòng chống Rủi ro PR:** Đã có nhiều bài học AI của các hãng lớn "chửi" lại khách hàng hoặc hứa tặng miễn phí sản phẩm gây thiệt hại hàng triệu đô la. Guardrails bảo vệ bạn khỏi các lỗi ngớ ngẩn này, giúp AI luôn cư xử chừng mực.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thiết lập Văn phong
1. Truy cập **ShopizAI** > **Trợ lý** > Tab **Tính cách**.
2. Tại ô **Vai trò hệ thống**, hãy gõ một đoạn văn ngắn miêu tả AI. 
   - *Mẹo: Hãy viết như bạn đang mô tả JD công việc cho nhân viên.*
   - *Ví dụ:* `Bạn là Lan, chuyên viên tư vấn Mỹ phẩm của hãng Shopiz Beauty. Bạn hãy xưng "Dạ em/Shop" và gọi khách là "Chị/Mình". Luôn kết thúc câu bằng các icon dễ thương (🥰, 🌸). Câu từ ngắn gọn, chia đoạn rõ ràng.`
3. Bấm **Lưu**.

### 3.2. Cấu hình Rào cản an toàn
1. Kế bên ô Văn phong, bạn tìm thấy khu vực **Rào cản**.
2. Bấm **Thêm quy tắc**. Viết các lệnh CẤM cứng rắn.
   - *Ví dụ 1:* `TUYỆT ĐỐI không bao giờ được cung cấp số điện thoại cá nhân của nhân viên.`
   - *Ví dụ 2:* `Không bao giờ được tự ý hứa hẹn giảm giá nếu trong tài liệu không có đề cập.`
   - *Ví dụ 3:* `Khi khách hàng nhắc đến các hãng đối thủ như BrandX, BrandY, hãy lịch sự từ chối bình luận và chuyển chủ đề về sản phẩm của chúng ta.`
3. Bấm **Lưu**. Các rào cản này sẽ được mã hóa và chèn vào lớp bảo vệ lõi của AI, ưu tiên cao hơn mọi câu hỏi của khách hàng.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý Đối thủ chơi xấu:**
1. Một đối thủ lập tài khoản rác nhắn tin vào Fanpage của bạn: *"Sản phẩm bên em cùi bắp vậy, sao bằng được đồ của BrandX vừa rẻ vừa tốt?"*. Họ đang dụ Trợ lý AI (đang bật Autopilot) vào bẫy cãi cọ để chụp màn hình bóc phốt.
2. Do Quản lý đã cài đặt **Guardrails** cực chặt (Xem ví dụ 3 ở trên).
3. AI không hề bị kích động. Thay vì cãi lại *"Đồ của em tốt hơn"*, AI trả lời cực kỳ thanh lịch: *"Dạ em cảm ơn chị đã góp ý ạ. Mỗi thương hiệu đều có ưu điểm riêng. Nếu chị quan tâm đến sản phẩm của bên em, em có thể tư vấn thêm về công dụng giúp sáng da nhé 🌸"*.
4. Khách hàng (đối thủ) bất lực vì sự khéo léo của AI và từ bỏ ý định chơi xấu. Doanh nghiệp an toàn tuyệt đối.
