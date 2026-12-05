---
sidebar_position: 13
title: Trợ lý ảo AI
---

# Trợ lý ảo AI

## 1. Trợ lý ảo AI là gì?
Trợ lý AI là nhân sự máy học mạnh mẽ nhất của hệ sinh thái Shopiz. Vượt xa Chatbot thế hệ cũ (vốn chỉ biết trả lời theo kịch bản nút bấm cố định), Trợ lý AI có khả năng đọc hiểu ngôn ngữ tự nhiên, bắt mạch cảm xúc khách hàng và trò chuyện như một con người thực thụ. Bạn có thể cấp cho Trợ lý AI khả năng Tự lái hoặc Yêu cầu nó làm trợ lý viết nháp cho bạn.

## 2. Tại sao tính năng này hữu ích?
- **Nhân sự không bao giờ ngủ:** Nó có thể nhận ca trực lúc 2 giờ sáng, tư vấn chính xác chính sách bảo hành, xin số điện thoại, xoa dịu khách hàng đang bực tức mà không cần trả lương thêm giờ.
- **Tự động hóa Tác vụ:** AI không chỉ biết "nói chuyện", nó còn biết "làm việc". Thay vì nhân viên tự đọc tin nhắn tìm mã đơn hàng, bạn có thể dạy AI một tác vụ: *"Hãy tự động trích xuất thông tin người dùng và tạo mã Đơn hàng"*.
- **Giảm chi phí vận hành:** Một Trợ lý AI có thể giải quyết lượng công việc tương đương với 5 nhân sự CSKH, đáp ứng hàng ngàn tin nhắn cùng lúc mà không bị trễ nải (SLA luôn luôn là 0 giây).

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Chế độ Tự lái vs Chế độ Trợ lý
Trợ lý AI có 2 cách thức hoạt động chính:
- **Tự lái:** AI sẽ tự động đọc tin nhắn của khách và phản hồi thẳng lại cho khách mà không cần nhân viên phê duyệt. (Thường bật cho ca đêm hoặc cho các kênh hỗ trợ kỹ thuật).
- **Trợ lý viết nháp:** Khi nhân viên đang trực, AI sẽ lui về hậu trường. Nó đọc tin nhắn của khách, tự động soạn sẵn một câu trả lời hoàn chỉnh thả vào khung chat. Nhân viên chỉ việc đọc lướt, chỉnh sửa đôi chút rồi bấm Gửi (Gấp 10 lần tốc độ tự gõ).

### 3.2. Bật/Tắt Trợ lý AI trong Hội thoại
Nếu hội thoại đã được gắn Trợ lý AI, trên thanh công cụ của mục nội dung tin nhắn sẽ có công tắc chuyển **Trợ lý AI**.
- Khi bật công tắc này, hệ thống sẽ cho phép AI tự động tư vấn và phản hồi khách hàng.
- Đồng thời, thẻ hội thoại tương ứng sẽ xuất hiện nhãn (tag) **Bot** để dễ dàng nhận biết.
- Nhân viên có thể tắt công tắc bất cứ lúc nào để trực tiếp tiếp quản lại cuộc trò chuyện.

### 3.3. Xây dựng Tác vụ AI
1. Trong menu Trợ lý AI, chuyển sang tab **Tác vụ**.
2. Bấm **Tạo tác vụ mới**.
3. Khai báo mục đích: VD: `Trích xuất SĐT và Địa chỉ từ tin nhắn để lưu vào CRM`.
4. AI sẽ sử dụng tác vụ này mỗi khi chat với khách. Nếu khách bảo *"Giao cho mình qua quận 1, sđt 09..."*, AI sẽ tự động kích hoạt API gọi lưu thông tin mà con người không cần can thiệp.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý Đổi Trả Đêm Khuya (E-Commerce):**
Cửa hàng thời trang online hay bị khách hàng chọn khung giờ 23h00 - 02h00 sáng để nhắn tin chốt đơn / đổi trả. Sáng mai rep thì khách đã bóc phốt.
1. Quản lý cài đặt **Automation (Tự động hóa)**: "Nếu thời gian là 23h, chuyển tất cả tin nhắn mới cho Nhóm AI".
2. **AI Autopilot** lập tức phản hồi khách lúc 23h01: *"Dạ em thay mặt cửa hàng xin lỗi chị nhiều. Kho bên em đã nghỉ. 8h sáng mai bên CSKH sẽ gọi qua SĐT đổi áo mới cho mình nhé. Mong chị cho em xin SĐT nha!"*
3. Khách hàng nhắn SĐT. AI sử dụng **Tác vụ AI** tự động lưu SĐT vào CRM.
4. Sáng hôm sau 8h, nhân viên vào hộp thư, thấy khách hàng phàn nàn đã "ngoan ngoãn" để lại SĐT. Nhân viên gọi đền bù. Rủi ro bóc phốt giảm về 0%.
