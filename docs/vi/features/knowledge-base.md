---
sidebar_position: 14
title: Kho tri thức
---

# Kho tri thức

## 1. Kho tri thức là gì?
Kho tri thức là bộ não và nguồn dữ liệu duy nhất mà Trợ lý AI của bạn được phép sử dụng. Nó cho phép bạn tải lên các tài liệu định dạng **PDF** hoặc cung cấp đường dẫn **URL** chứa các thông tin như Chính sách bảo hành, Báo giá, Hướng dẫn sử dụng sản phẩm. Hệ thống sử dụng công nghệ RAG (Retrieval-Augmented Generation) để AI đọc, hiểu và tự trích xuất câu trả lời chuẩn xác từ các dữ liệu này.

## 2. Tại sao tính năng này hữu ích?
- **Chống "Ảo giác AI":** Nếu không có tài liệu, AI có thể "bịa" ra thông tin (như hứa giảm giá 50% cho khách). Việc giới hạn AI chỉ được đọc từ Kho tri thức đảm bảo câu trả lời luôn chính xác tuyệt đối theo ý muốn của doanh nghiệp.
- **Trung tâm Onboarding nhân sự:** Không chỉ dành cho AI, Kho tri thức còn là thư viện để các nhân viên mới vào đọc và tự học nghiệp vụ thay vì phải liên tục đi hỏi quản lý.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thêm Tài liệu vào Kho
1. Truy cập menu **ShopizAI** > **Tài liệu**.
2. Chọn tính năng thêm mới. Tài liệu hiện tại hỗ trợ bổ sung qua 2 hình thức: Tải lên file **PDF** hoặc nhập đường dẫn **URL**.
3. Xác nhận tải lên.
4. Sau khi đọc hiểu dữ liệu (embedding), AI sẽ tự động chuyển tài liệu của bạn thành một bộ **FAQs** tương ứng với nội dung gốc.
5. Khi tiến trình hoàn tất, Trợ lý AI đã sẵn sàng sử dụng kiến thức mới.

### 3.2. Quản lý Bộ câu hỏi (FAQs)
Sau khi tài liệu được tải lên hoặc URL được đồng bộ, hệ thống AI sẽ tự động phân tích và trích xuất nội dung thành một bộ **FAQs** (Các câu hỏi thường gặp).
- **Xem trước FAQs:** Bạn có thể xem danh sách các câu hỏi và câu trả lời mà AI đã tạo ra từ tài liệu gốc.
- **Chỉnh sửa linh hoạt:** Nếu AI tạo ra câu trả lời chưa hoàn toàn sát ý, bạn có thể chủ động chỉnh sửa lại nội dung của từng câu FAQ để đảm bảo độ chính xác cao nhất.
- **Thêm/Xóa câu hỏi:** Quản trị viên được phép thêm mới các câu hỏi thủ công hoặc xóa bỏ những câu hỏi không cần thiết khỏi bộ FAQs.
- **Kiểm soát chất lượng:** Việc tinh chỉnh bộ FAQs giúp Trợ lý AI có nguồn dữ liệu chuẩn xác hơn, từ đó đưa ra câu trả lời cho khách hàng một cách tự nhiên và đúng trọng tâm nhất.

### 3.3. Chỉnh sửa và Cập nhật Tài liệu
Khi doanh nghiệp thay đổi chính sách (VD: Đổi từ bảo hành 6 tháng sang 12 tháng), bạn KHÔNG NÊN để cả file cũ và file mới trên hệ thống, điều này làm AI bị nhầm lẫn.
1. Xóa file cũ: Tìm file `chinh-sach-bao-hanh-2025.pdf`, bấm nút **Xóa (Thùng rác)** ở bên phải.
2. Tải lên file mới `chinh-sach-bao-hanh-2026.pdf` như bước 3.1.
3. Trợ lý AI sẽ lập tức "quên" chính sách cũ và áp dụng chính sách mới.

### 3.4. Test thử kiến thức của AI
Sau khi tải tài liệu, bạn nên kiểm tra xem AI học có chuẩn không.
1. Chuyển sang tab **Thử nghiệm**.
2. Trong khung chat thử nghiệm, hãy đóng vai khách hàng hỏi: *"Bên bạn bảo hành sản phẩm bao lâu?"*
3. AI sẽ trả lời (VD: *"Dạ bảo hành 12 tháng ạ"*) kèm theo một đường link trích dẫn: `[Source: chinh-sach-bao-hanh-2026.pdf - Page 2]`. Nhờ trích dẫn này, bạn biết chắc chắn AI đang trả lời đúng dựa trên tài liệu nào.

## 4. Thực tiễn áp dụng
**Kịch bản Xây dựng hệ thống Trả lời thắc mắc:**
Bạn là trung tâm Tiếng Anh, có lịch khai giảng phức tạp với 50 lớp khác nhau.
1. Quản lý tải 1 file Excel (hoặc PDF) `lich-khai-giang-thang-5.pdf` lên **Kho tri thức**.
2. Khách hàng nhắn Fanpage: *"Tháng 5 có lớp IELTS nào học tối 3-5-7 ở cơ sở Cầu Giấy không em?"*
3. Thay vì nhân viên phải lật tung file Excel lên tìm, Trợ lý AI (đang bật chế độ Draft) tự động quét file trong tích tắc, và soạn sẵn câu nháp: *"Dạ cơ sở Cầu Giấy đang có lớp IELTS 6.5 học tối 3-5-7 lúc 18h anh nhé, học phí là..."*.
4. Nhân viên chỉ việc bấm **Gửi**. Phản hồi siêu tốc trong 5 giây cho một câu hỏi cực khó!
